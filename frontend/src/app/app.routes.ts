import { Routes } from '@angular/router';

import { MainLayoutComponent } from './core/layout/main-layout.component';
import { appReadyGuard } from './core/guards/app-ready.guard';
import { LandingPageComponent } from './features/landing/pages/landing-page.component';
import { SolarSystemPageComponent } from './features/solar-system/pages/solar-system-page.component';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [appReadyGuard],
    children: [
      {
        path: '',
        component: LandingPageComponent,
        title: 'Portfolio',
      },
      {
        path: 'solar-system',
        component: SolarSystemPageComponent,
        title: 'Solar System',
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
