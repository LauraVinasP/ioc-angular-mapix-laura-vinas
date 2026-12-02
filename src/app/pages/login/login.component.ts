import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.component.scss',
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  readonly auth = inject(AuthService);

  readonly error = signal(false);

  form = this.fb.nonNullable.group({
    usuari: ['', Validators.required],
    contrasenya: ['', Validators.required],
  });

  entra(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const { usuari, contrasenya } = this.form.getRawValue();

    if (this.auth.login(usuari, contrasenya)) {
      // Torna a la ruta que es volia visitar, o al catàleg
      const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');
      const desti = returnUrl?.startsWith('/') ? returnUrl : '/rutes';
      this.router.navigateByUrl(desti);
    } else {
      this.error.set(true);
    }
  }

  surt(): void {
    this.auth.logout();
    this.form.reset();
  }
}