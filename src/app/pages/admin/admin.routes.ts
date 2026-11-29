import { Routes } from '@angular/router';
import { NovaRutaPaginaComponent } from './nova-ruta-pagina/nova-ruta-pagina.component';

// Rutes de la secció admin (es carreguen en lazy)
export const ADMIN_ROUTES: Routes = [
  { path: 'nova', component: NovaRutaPaginaComponent, title: 'Nova ruta · Mapix' },
  { path: '', redirectTo: 'nova', pathMatch: 'full' },
];