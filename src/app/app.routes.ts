import { Routes } from '@angular/router';
import { SolarSystemComponent } from './solar-system/solar-system.component';

import { MissionDashboardComponent } from './mission-dashboard/mission-dashboard.component';

export const routes: Routes = [
  { path: '', component: SolarSystemComponent },
  { path: 'dashboard', component: MissionDashboardComponent },
];
