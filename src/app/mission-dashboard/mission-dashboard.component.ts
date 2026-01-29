import { Component, computed, signal, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

import { SOLAR_SYSTEM_DATA } from '../data/solar-system.data';
import { PLANET_SVGS } from '../data/planet-assets';
import { PlanetData } from '../models/planet.model';

// Adaptation of data models
interface CelestialBody extends PlanetData {
  imageUrl?: string; // Kept for backward compatibility if needed, but we'll use SVGs
}

@Component({
  selector: 'app-mission-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './mission-dashboard.component.html',
  styleUrl: './mission-dashboard.component.scss'
})
export class MissionDashboardComponent {
  private sanitizer = inject(DomSanitizer);

  // --- SIGNALS STATE ---
  
  // Data Source
  celestialBodies = signal<CelestialBody[]>(SOLAR_SYSTEM_DATA as CelestialBody[]);

  // UI State
  currentFilter = signal<'All' | 'Planet' | 'Star'>('All');
  showFactState = signal<{[key: string]: boolean}>({}); // Track which cards show facts
  
  // Knowledge Base (Sidebar)
  globalFacts = [
    "ดาวนิวตรอนสามารถหมุนได้เร็วถึง 600 รอบต่อวินาที",
    "อวกาศเงียบสนิทอย่างสมบูรณ์เพราะไม่มีชั้นบรรยากาศเพื่อนำพาเสียง",
    "ชุดอวกาศของ NASA ครบชุดมีราคาสูงถึง 12,000,000 ดอลลาร์",
    "เราสามารถนำโลกหนึ่งล้านใบใส่เข้าไปในดวงอาทิตย์ได้",
    "มีต้นไม้บนโลกมากกว่าดาวฤกษ์ในทางช้างเผือก"
  ];
  randomFact = signal(this.globalFacts[0]);

  // --- COMPUTED SIGNALS ---
  
  filteredBodies = computed(() => {
    const filter = this.currentFilter();
    if (filter === 'All') return this.celestialBodies();
    return this.celestialBodies().filter(b => b.type === filter);
  });

  // --- ACTIONS ---

  setFilter(filter: 'All' | 'Planet' | 'Star') {
    this.currentFilter.set(filter);
  }

  encodeURL(url: string): string {
    return encodeURI(url);
  }

  toggleFact(id: string) {
    this.showFactState.update(state => ({
      ...state,
      [id]: !state[id]
    }));
  }

  getPlanetTexture(id: string): string {
    const texMap: {[key: string]: string} = {
      'sun': '태양_2.jpg',
      'mercury': 'mercury.jpg',
      'venus': 'Venus.jpg',
      'earth': 'Earth Map.jpg',
      'mars': 'mars.jpg',
      'jupiter': 'Jupitar.jpg',
      'saturn': 'saturn.jpg',
      'uranus': 'uranus.jpg',
      'neptune': 'neptune.jpg',
      'moon': 'moon_map_002.jpg'
    };
    return `/textures/${texMap[id] || id + '.jpg'}`;
  }

  nextFact() {
    const currentIndex = this.globalFacts.indexOf(this.randomFact());
    const nextIndex = (currentIndex + 1) % this.globalFacts.length;
    this.randomFact.set(this.globalFacts[nextIndex]);
  }
}
