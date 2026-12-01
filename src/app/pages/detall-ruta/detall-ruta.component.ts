import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { DatePipe } from '@angular/common';
import { catchError, map, of, switchMap } from 'rxjs';
import { RutesService } from '../../services/rutes.service';

type Pestanya = 'aventura' | 'recorregut' | 'dades';

@Component({
  imports: [RouterLink, DatePipe],
  selector: 'app-detall-ruta',
  styleUrl: './detall-ruta.component.scss',
  templateUrl: './detall-ruta.component.html',
})
export class DetallRutaComponent {
  private route = inject(ActivatedRoute);
  private rutesService = inject(RutesService);

  readonly pestanyes: { id: Pestanya; text: string }[] = [
    { id: 'aventura', text: 'Aventura' },
    { id: 'recorregut', text: 'Recorregut' },
    { id: 'dades', text: 'Dades' },
  ];

  // Llegeix el paràmetre :id i demana la ruta a l'API
  // undefined = carregant
  //  null = no s'ha trobat
  readonly ruta = toSignal(
    this.route.paramMap.pipe(
      map(params => params.get('id') ?? ''),
      switchMap(id => this.rutesService.obtenirRuta(id).pipe(
        catchError(() => of(null))
      ))
    )
  );

  // Llegeix el queryParam ?tab=
  private queryParams = toSignal(this.route.queryParamMap, { requireSync: true });

  readonly tab = computed<Pestanya>(() => {
    const t = this.queryParams().get('tab');
    return t === 'recorregut' || t === 'dades' ? t : 'aventura';
  });
}