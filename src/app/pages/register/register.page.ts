import { Component } from '@angular/core';
import { Router } from '@angular/router';
import {
  IonButton,
  IonContent, IonHeader, IonTitle, IonToolbar,
  IonItem, IonLabel, IonInput,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent,
    IonItem, IonLabel, IonInput, IonButton,
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    FormsModule
  ],
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss']
})
export class RegisterPage {
  nombre = '';
  apellido = '';
  email = '';
  password = '';
  confirmPassword = '';
  errorMsg = '';
  successMsg = '';

  constructor(private auth: AuthService, private router: Router) {}

  onRegister() {
    this.errorMsg = '';
    this.successMsg = '';

    if (!this.nombre || !this.apellido || !this.email || !this.password || !this.confirmPassword) {
      this.errorMsg = 'Completa todos los campos.';
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.errorMsg = 'Las contraseñas no coinciden.';
      return;
    }

    const res = this.auth.register({
      nombre: this.nombre,
      apellido: this.apellido,
      email: this.email,
      password: this.password
    });

    if (!res.ok) {
      this.errorMsg = res.message || 'No se pudo registrar.';
      return;
    }

    this.successMsg = 'Registro exitoso. Ahora puedes iniciar sesión.';
    // Navega a login tras un pequeño tiempo o inmediato:
    this.router.navigateByUrl('/login');
  }
}
