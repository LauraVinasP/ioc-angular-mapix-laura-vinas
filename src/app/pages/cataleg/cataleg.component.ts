import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FiltresRuta, Ruta } from '../../models/ruta.model';
import { RutesService } from '../../services/rutes.service';
import { BarraFiltresComponent } from '../../components/barra-filtres/barra-filtres.component';
import { LlistaRutaComponent } from '../../components/llista-ruta/llista-ruta.component';

@Component({
  imports: [BarraFiltresComponent, LlistaRutaComponent],
  selector: 'app-cataleg',
  styleUrl: './cataleg.component.scss',
  templateUrl: './cataleg.component.html',
})
export class CatalegComponent {
  private rutesService = inject(RutesService);
  private router = inject(Router);

  readonly rutes = this.rutesService.rutes;
  readonly carregant = this.rutesService.carregant;
  readonly error = this.rutesService.error;
  filtres: FiltresRuta = { text: '', comarca: 'Totes' };

  constructor() {
    this.rutesService.cercar(this.filtres);
  }

  actualitzaFiltres(filtres: FiltresRuta): void {
    this.filtres = filtres;
    this.rutesService.cercar(filtres);
  }

  reintentar(): void {
    this.rutesService.reintentar();
  }

  // Navegació programàtica que obre el detall de la ruta
  seleccionaRuta(ruta: Ruta): void {
    this.router.navigate(['/rutes', ruta.id]);
  }
}