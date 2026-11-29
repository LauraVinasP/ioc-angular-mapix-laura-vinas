import { Component, computed, inject, signal } from '@angular/core';
import { NavigationEnd, Router, RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

interface Molla {
  text: string;
  url: string;
}

const NOMS: Record<string, string> = {
  rutes: 'Rutes',
  login: 'Entrar',
  sobre: 'Sobre Mapix',
  admin: 'Administració',
  nova: 'Nova ruta',
};

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  selector: 'app-root',
  styleUrl: './app.component.scss',
  templateUrl: './app.component.html',
})
export class App {
  protected readonly title = signal('ioc-angular-mapix-laura-vinas');
  public appName = 'Mapix';

  private router = inject(Router);

  // URL actual que s'actualitza a cada navegació
  private url = toSignal(
    this.router.events.pipe(
      filter(e => e instanceof NavigationEnd),
      map(e => (e as NavigationEnd).urlAfterRedirects)
    ),
    { initialValue: this.router.url }
  );

  // Fil d'Ariadna, un tros per cada part de la URL
  readonly molles = computed<Molla[]>(() => {
    const parts = this.url().split('?')[0].split('/').filter(p => p);
    let acumulat = '';
    return parts.map(part => {
      acumulat += '/' + part;
      return { text: NOMS[part] ?? 'Ruta ' + part, url: acumulat };
    });
  });
}