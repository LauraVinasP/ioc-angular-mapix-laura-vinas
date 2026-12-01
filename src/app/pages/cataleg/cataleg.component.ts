import { Component, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Comarca, FiltresRuta, Ruta } from '../../models/ruta.model';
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
  private route = inject(ActivatedRoute);

  readonly rutes = this.rutesService.rutes;
  readonly carregant = this.rutesService.carregant;
  readonly error = this.rutesService.error;
  filtres: FiltresRuta = { text: '', comarca: 'Totes' };

  constructor() {
    // La URL és la font de veritat: cada canvi dels queryParams llança la cerca
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe(params => {
      this.filtres = {
        text: params.get('text') ?? '',
        comarca: (params.get('comarca') as Comarca | null) ?? 'Totes',
      };
      this.rutesService.cercar(this.filtres);
    });
  }

  // Navegació programàtica: guarda els filtres a la URL
  actualitzaFiltres(filtres: FiltresRuta): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        text: filtres.text || null,
        comarca: filtres.comarca === 'Totes' ? null : filtres.comarca,
      },
    });
  }

  reintentar(): void {
    this.rutesService.reintentar();
  }

  // Navegació programàtica que obre el detall de la ruta
  seleccionaRuta(ruta: Ruta): void {
    this.router.navigate(['/rutes', ruta.id]);
  }
}