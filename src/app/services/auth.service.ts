import { Injectable, computed, signal } from '@angular/core';

// Credencials simulades: no hi ha cap servidor d'usuaris
const USUARI = 'laura';
const CONTRASENYA = 'mapix2026';

@Injectable({ providedIn: 'root' })
export class AuthService {
  // Estat de l'usuari: null si no ha iniciat sessió
  readonly usuari = signal<string | null>(null);
  readonly autenticat = computed(() => this.usuari() !== null);

  login(usuari: string, contrasenya: string): boolean {
    if (usuari === USUARI && contrasenya === CONTRASENYA) {
      this.usuari.set(usuari);
      return true;
    }
    return false;
  }

  logout(): void {
    this.usuari.set(null);
  }
}