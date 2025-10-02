import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonButton,IonCard, IonCardContent, IonCardHeader, IonCardTitle,IonContent, IonHeader, IonItem, IonLabel, IonInput,IonTitle, IonToolbar} from '@ionic/angular/standalone';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [IonHeader, IonToolbar, IonTitle, IonContent,IonCard, IonCardHeader, IonCardTitle, IonCardContent,IonItem, IonLabel, IonInput, IonButton,FormsModule, RouterLink],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss']
})
export class LoginPage {
  email = 'ra.espinozag@duocuc.cl';
  password = '12345';
  showError = 'email / contraseña invalida';

  constructor(private auth: AuthService, private router: Router) {}

  onLogin() {
    this.showError = '';
    if (!this.email || !this.password) {
      this.showError = 'Por favor completa correo y contraseña.';
      return;
    }
    const ok = this.auth.login(this.email, this.password);
    if (ok) {
      this.router.navigateByUrl('/home');
    } else {
      this.showError = 'Email o contraseña incorrectos.';
    }
  }
}

