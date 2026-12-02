import { Routes } from '@angular/router';
import { CatalegComponent } from './pages/cataleg/cataleg.component';
import { DetallRutaComponent } from './pages/detall-ruta/detall-ruta.component';
import { LoginComponent } from './pages/login/login.component';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'rutes', pathMatch: 'full' },
  { path: 'rutes', component: CatalegComponent, title: 'Rutes · Mapix' },
  { path: 'rutes/:id', component: DetallRutaComponent, title: 'Detall · Mapix' },
  { path: 'login', component: LoginComponent, title: 'Entrar · Mapix' },
  {
    path: 'sobre',
    loadComponent: () => import('./pages/sobre/sobre.component').then(m => m.SobreComponent),
    title: 'Sobre Mapix',
  },
  {
    path: 'admin',
    canActivate: [authGuard],
    loadChildren: () => import('./pages/admin/admin.routes').then(m => m.ADMIN_ROUTES),
  },
  { path: '**', redirectTo: 'rutes' },
];