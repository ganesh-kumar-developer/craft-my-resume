import { Routes } from '@angular/router';
import { LandingPage } from './features/landing-page/landing-page';
import { BaseComponent } from './features/base-component/base-component';
import { IntroCard } from './features/intro-card/intro-card';

export const routes: Routes = [
  {
    path: '',
    redirectTo: '/intro',
    pathMatch: 'full',
  },
//   {
//     path: '**',
//     redirectTo: '/intro',
//     pathMatch: 'full',
//   },
  {
    path: 'base',
    component: BaseComponent,
  },
  {
    path: 'intro',
    component: IntroCard,
  },
];
