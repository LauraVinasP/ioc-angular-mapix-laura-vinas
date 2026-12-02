import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Guard funcional: només deixa passar si l'usuari ha iniciat sessió
export const authGuard: CanActivateFn = (route, state) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  if (auth.autenticat()) {
    return true;
  }

  // Si no, redirigeix a /login i guarda la ruta que volia veure
  return router.createUrlTree(['/login'], {
    queryParams: { returnUrl: state.url },
  });
};