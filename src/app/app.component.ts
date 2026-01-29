import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AiAssistantComponent } from './components/ai-assistant/ai-assistant.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, AiAssistantComponent],
  template: `
    <nav class="main-nav">
      <div class="logo">🚀 SPACE HUB</div>
      <div class="nav-links">
        <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">SOLAR SYSTEM</a>
        <a routerLink="/dashboard" routerLinkActive="active">DASHBOARD</a>
      </div>
    </nav>
    <router-outlet />
    <app-ai-assistant />
  `,
  styles: [`
    :host {
      display: block;
      height: 100vh;
      overflow: hidden;
      display: flex;
      flex-direction: column;
    }

    .main-nav {
      position: fixed;
      top: 1rem;
      left: 50%;
      transform: translateX(-50%);
      z-index: 2000;
      background: rgba(10, 10, 20, 0.7);
      backdrop-filter: blur(15px);
      padding: 0.5rem 2rem;
      border-radius: 50px;
      border: 1px solid rgba(255, 255, 255, 0.1);
      display: flex;
      align-items: center;
      gap: 2rem;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }

    .logo {
      font-family: 'Orbitron', sans-serif;
      font-weight: bold;
      color: #00ffff;
      letter-spacing: 2px;
      font-size: 0.9rem;
    }

    .nav-links {
      display: flex;
      gap: 1rem;
    }

    .nav-links a {
      color: #fff;
      text-decoration: none;
      font-family: 'Rajdhani', sans-serif;
      font-weight: 600;
      font-size: 0.85rem;
      padding: 8px 16px;
      border-radius: 20px;
      transition: all 0.3s;
      letter-spacing: 1px;
    }

    .nav-links a:hover {
      background: rgba(255, 255, 255, 0.05);
      color: #00ffff;
    }

    .nav-links a.active {
      background: #00ffff;
      color: #000;
    }
  `]
})
export class AppComponent {}
