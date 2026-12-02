import { ChangeDetectionStrategy, Component, EventEmitter, Input, Output } from '@angular/core';
import {Ruta } from '../../models/ruta.model';
import { TargetaRutaComponent } from '../targeta-ruta/targeta-ruta.component';
import {ScrollingModule} from '@angular/cdk/scrolling';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TargetaRutaComponent, ScrollingModule],
  selector: 'app-llista-ruta',
  styleUrl: './llista-ruta.component.scss',
  templateUrl: './llista-ruta.component.html',
})
export class LlistaRutaComponent {
  @Input({ required: true }) rutes!: Ruta[];
  @Input() rutaSeleccionadaId: string | null = null;
  @Output() selecciona = new EventEmitter<Ruta>();

  propagaSeleccio(ruta: Ruta): void {
    this.selecciona.emit(ruta);
  }

  perId(_index: number, ruta: Ruta): string {
    return ruta.id;
  }
}
