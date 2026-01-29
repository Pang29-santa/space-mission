import { Component, signal, computed, inject, ElementRef, ViewChild, AfterViewInit, OnDestroy, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SOLAR_SYSTEM_DATA } from '../data/solar-system.data';
import { PlanetData } from '../models/planet.model';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

@Component({
  selector: 'app-solar-system',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="universe" #universeContainer>
      <!-- Canvas for Three.js -->
      <canvas #solarCanvas class="solar-canvas"></canvas>

      <!-- UI Overlays (Info Card) -->
      <div class="info-overlay" *ngIf="selectedPlanetData() as p" [class.active]="!!p">
        <div class="info-card glass-panel">
          <button class="close-btn" (click)="clearSelection()">×</button>
          
          <div class="info-header" [style.background]="p.color">
            <h1 class="glow-text">{{ p.name === 'ดวงอาทิตย์' ? 'ดวงอาทิตย์' : p.name }}</h1>
            <span class="type-badge">
              {{ p.type === 'Star' ? 'ดาวฤกษ์' : (p.type === 'Planet' ? 'ดาวเคราะห์' : 'ดวงจันทร์บริวาร') }}
            </span>
          </div>
          
          <div class="info-body">
            <p class="description">{{ p.description }}</p>
            
            <div class="stats-grid">
              <div class="stat"><label>อุณหภูมิ</label><span>{{ p.stats.temp }}</span></div>
              <div class="stat"><label>เส้นผ่านศูนย์กลาง</label><span>{{ p.stats.diameter }}</span></div>
              <div class="stat"><label>ระยะเวลาหนึ่งวัน</label><span>{{ p.stats.dayLength }}</span></div>
              <div class="stat"><label>ดวงจันทร์</label><span>{{ p.stats.moons }}</span></div>
            </div>

            <div class="fun-facts">
              <h3>รู้หรือไม่?</h3>
              <ul><li *ngFor="let fact of p.funFacts">{{ fact }}</li></ul>
            </div>
          </div>
        </div>
      </div>

      <!-- Controls -->
      <div class="controls glass-panel">
        <div class="control-group">
          <label>ความเร็วการจำลอง</label>
          <input type="range" min="0" max="5" step="0.1" [value]="timeScale()" (input)="updateTimeScale($event)">
          <span class="speed-val text-neon">{{ timeScale() }} เท่า</span>
        </div>
        <div class="hint">คลิกที่ดาวเพื่อดูข้อมูล • ลากเพื่อหมุน • สกロールเพื่อซูม</div>
      </div>

      <!-- NASA Style Brand -->
      <div class="brand">
        <div class="brand-line"></div>
        <div class="brand-text">สำรวจระบบสุริยะ 3 มิติ</div>
      </div>
    </div>
  `,
  styleUrl: './solar-system.component.scss'
})
export class SolarSystemComponent implements AfterViewInit, OnDestroy {
  @ViewChild('solarCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('universeContainer') containerRef!: ElementRef<HTMLDivElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private controls!: OrbitControls;
  private planets3D: { mesh: THREE.Mesh; data: PlanetData; orbitGroup: THREE.Group }[] = [];
  private sunMesh!: THREE.Mesh;
  private raycaster = new THREE.Raycaster();
  private mouse = new THREE.Vector2();
  private animationId?: number;
  private zone = inject(NgZone);

  data = SOLAR_SYSTEM_DATA;
  selectedPlanetId = signal<string | null>(null);
  timeScale = signal(1);
  selectedPlanetData = computed(() => this.data.find(p => p.id === this.selectedPlanetId()));

  ngAfterViewInit() {
    this.initThree();
  }

  ngOnDestroy() {
    if (this.animationId) cancelAnimationFrame(this.animationId);
    this.renderer?.dispose();
    window.removeEventListener('resize', this.onResize);
    window.removeEventListener('click', this.onClick);
  }

  private initThree() {
    const canvas = this.canvasRef.nativeElement;

    // SCENE
    this.scene = new THREE.Scene();

    // STARS BACKGROUND
    this.createStarfield();

    // CAMERA
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 10000);
    this.camera.position.set(0, 500, 1000);

    // RENDERER
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true });
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(1); // Optimize for performance (was window.devicePixelRatio)
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;

    // BACKGROUND (STARS)
    this.createStarfield();

    // CONTROLS
    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.05;
    this.controls.minDistance = 100;
    this.controls.maxDistance = 4000;

    // LIGHTING
    // Point light at the sun to illuminate planets
    const sunLight = new THREE.PointLight(0xffffff, 5, 4000);
    this.scene.add(sunLight);

    // Ambient light to ensure the dark side isn't pitch black
    this.scene.add(new THREE.AmbientLight(0xffffff, 0.4));

    // TEXTURES
    const textureLoader = new THREE.TextureLoader();

    // THE SUN (ULTRA HD)
    const sunGeo = new THREE.SphereGeometry(70, 32, 32);
    const sunMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: textureLoader.load('/textures/태양_2.jpg'), // High Detail Korean Sun Texture
      emissive: 0xff4400,
      emissiveMap: textureLoader.load('/textures/On-Fire-07.jpg'), // Fiery detail
      emissiveIntensity: 2.5,
      roughness: 0,
    });
    this.sunMesh = new THREE.Mesh(sunGeo, sunMat);
    this.sunMesh.userData = { id: 'sun' };
    this.scene.add(this.sunMesh);

    // ATMOSPHERIC RIM GLOW (HALO)
    // We use a slightly larger sphere with BackSide rendering and transparency
    // to create a soft aura without hard edges.
    const glowGeo = new THREE.SphereGeometry(76, 32, 32);
    const glowMat = new THREE.MeshBasicMaterial({
      color: 0xff6600,
      transparent: true,
      opacity: 0.2,
      side: THREE.BackSide
    });
    const rimGlow = new THREE.Mesh(glowGeo, glowMat);
    this.sunMesh.add(rimGlow);

    // SECONDARY SOFTER GLOW
    const outerGlowGeo = new THREE.SphereGeometry(85, 32, 32);
    const outerGlowMat = new THREE.MeshBasicMaterial({
      color: 0xff3300,
      transparent: true,
      opacity: 0.1,
      side: THREE.BackSide
    });
    const outerGlow = new THREE.Mesh(outerGlowGeo, outerGlowMat);
    this.sunMesh.add(outerGlow);

    // PLANETS
    const orbitScale = 280;
    const sizeBase = 14;

    this.data.filter(p => p.type === 'Planet').forEach(p => {
      const distance = p.distanceAU * orbitScale + 140;

      // Better Orbit Path
      const segments = 128;
      const orbitPoints = [];
      for (let i = 0; i <= segments; i++) {
        const theta = (i / segments) * Math.PI * 2;
        orbitPoints.push(new THREE.Vector3(Math.cos(theta) * distance, 0, Math.sin(theta) * distance));
      }
      const orbitGeo = new THREE.BufferGeometry().setFromPoints(orbitPoints);
      const orbitMat = new THREE.LineBasicMaterial({ color: 0x555555, transparent: true, opacity: 0.2 });
      this.scene.add(new THREE.Line(orbitGeo, orbitMat));

      // Planet Mesh
      const planetSize = p.sizeRelative * sizeBase;
      const planetGeo = new THREE.SphereGeometry(planetSize, 32, 32);

      const planetMat = new THREE.MeshStandardMaterial({
        color: p.color, // USE FALLBACK COLOR FROM DATA
        roughness: 0.8,
        metalness: 0.2
      });

      // Realistic Texture Mapping (Using your Local HD Textures)
      const texBase = '/textures/';
      const texMap: { [key: string]: string } = {
        'mercury': 'mercury.jpg',
        'venus': 'Venus.jpg',
        'earth': 'Earth Map.jpg',
        'mars': 'mars.jpg',
        'jupiter': 'Jupitar.jpg',
        'saturn': 'saturn.jpg',
        'uranus': 'uranus.jpg',
        'neptune': 'neptune.jpg'
      };

      if (texMap[p.id]) {
        textureLoader.load(texBase + texMap[p.id], (tex) => {
          planetMat.map = tex;
          planetMat.color.set(0xffffff);
          planetMat.needsUpdate = true;
        });
      }

      const planetMesh = new THREE.Mesh(planetGeo, planetMat);
      planetMesh.userData = { id: p.id };

      // Add Cloud Layer for Earth
      if (p.id === 'earth') {
        const cloudGeo = new THREE.SphereGeometry(planetSize + 0.3, 32, 32);
        const cloudMat = new THREE.MeshStandardMaterial({
          map: textureLoader.load('/textures/Earth Map.jpg'),
          transparent: true,
          opacity: 0.4,
          blending: THREE.AdditiveBlending
        });
        const cloudMesh = new THREE.Mesh(cloudGeo, cloudMat);
        cloudMesh.userData = { isClouds: true };
        planetMesh.add(cloudMesh);
      }

      // Orbit Group
      const orbitGroup = new THREE.Group();
      this.scene.add(orbitGroup);
      orbitGroup.add(planetMesh);

      orbitGroup.rotation.y = Math.random() * Math.PI * 2;
      planetMesh.position.x = distance;

      this.planets3D.push({ mesh: planetMesh, data: p, orbitGroup });

      // Rings (Saturn)
      if (p.id === 'saturn') {
        const ringGeo = new THREE.RingGeometry(planetSize * 1.5, planetSize * 2.8, 32);
        const ringMat = new THREE.MeshStandardMaterial({
          map: textureLoader.load('/textures/saturn.jpg'),
          side: THREE.DoubleSide,
          transparent: true,
          opacity: 0.8
        });
        // Fixing ring texture coordinates
        const pos = ringGeo.attributes['position'];
        const v3 = new THREE.Vector3();
        for (let i = 0; i < pos.count; i++) {
          v3.fromBufferAttribute(pos, i);
          ringGeo.attributes['uv'].setXY(i, v3.length() < (planetSize * 2) ? 0 : 1, 1);
        }

        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.rotation.x = Math.PI / 2.2;
        planetMesh.add(ring);
      }
    });

    // MOONS (Render after planets so parent meshes exist)
    this.data.filter(p => p.type === 'Moon').forEach(m => {
      const parent = this.planets3D.find(p => p.data.id === m.parentId);
      if (!parent) return;

      const moonDist = 30; // Closer to planet
      const moonSize = m.sizeRelative * sizeBase * 0.5;
      const moonGeo = new THREE.SphereGeometry(moonSize, 32, 32);
      const moonMat = new THREE.MeshStandardMaterial({
        color: m.color,
        map: textureLoader.load('/textures/moon_map_002.jpg')
      });
      const moonMesh = new THREE.Mesh(moonGeo, moonMat);
      moonMesh.userData = { id: m.id };

      const moonOrbitGroup = new THREE.Group();
      parent.mesh.add(moonOrbitGroup); // Attach to planet mesh
      moonOrbitGroup.add(moonMesh);
      moonMesh.position.x = moonDist;

      this.planets3D.push({ mesh: moonMesh, data: m, orbitGroup: moonOrbitGroup });
    });

    window.addEventListener('resize', this.onResize);
    window.addEventListener('mousedown', this.onClick);

    this.zone.runOutsideAngular(() => {
      let lastTime = 0;
      const targetFPS = 30;
      const interval = 1000 / targetFPS;

      const animate = (time: number) => {
        this.animationId = requestAnimationFrame(animate);

        const delta = time - lastTime;

        if (delta > interval) {
          // Adjust for any extra time buffer
          lastTime = time - (delta % interval);
          this.renderFrame();
        }
      };
      requestAnimationFrame(animate);
    });
  }

  private createStarfield() {
    const starGeometry = new THREE.BufferGeometry();
    const starMaterial = new THREE.PointsMaterial({ color: 0x888888, size: 1, sizeAttenuation: true });
    const positions = [];
    for (let i = 0; i < 5000; i++) {
      positions.push((Math.random() - 0.5) * 6000);
      positions.push((Math.random() - 0.5) * 6000);
      positions.push((Math.random() - 0.5) * 6000);
    }
    starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    this.scene.add(new THREE.Points(starGeometry, starMaterial));
  }

  private renderFrame() {
    const delta = 0.01 * this.timeScale();

    this.sunMesh.rotation.y += 0.004 * this.timeScale();
    this.planets3D.forEach(p => {
      // Different speeds for each planet based on orbitPeriod
      p.orbitGroup.rotation.y += (0.2 / p.data.orbitPeriod) * this.timeScale();
      p.mesh.rotation.y += 0.04 * this.timeScale();
      // Rotate clouds if earth
      if (p.data.id === 'earth') {
        const clouds = p.mesh.children.find(c => c.userData['isClouds']);
        if (clouds) clouds.rotation.y += 0.01 * this.timeScale();
      }
    });

    this.controls.update();

    // Smooth Camera Follow
    if (this.selectedPlanetId()) {
      const targetPlanet = this.planets3D.find(p => p.data.id === this.selectedPlanetId());
      if (targetPlanet) {
        // Get world position of the planet
        const targetPos = new THREE.Vector3();
        targetPlanet.mesh.getWorldPosition(targetPos);

        // Smoothly move controls target
        this.controls.target.lerp(targetPos, 0.05);
      } else if (this.selectedPlanetId() === 'sun') {
        this.controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.05);
      }
    } else {
      this.controls.target.lerp(new THREE.Vector3(0, 0, 0), 0.05);
    }

    this.renderer.render(this.scene, this.camera);
  }

  private onResize = () => {
    this.camera.aspect = window.innerWidth / window.innerHeight;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(window.innerWidth, window.innerHeight);
  };

  private onClick = (event: MouseEvent) => {
    this.mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.scene.children, true);

    if (intersects.length > 0) {
      const selected = intersects.find(i => i.object.userData['id']);
      if (selected) {
        this.zone.run(() => {
          this.selectedPlanetId.set(selected.object.userData['id']);
        });
      }
    }
  };

  clearSelection() {
    this.selectedPlanetId.set(null);
  }

  updateTimeScale(event: any) {
    this.timeScale.set(parseFloat(event.target.value));
  }
}
