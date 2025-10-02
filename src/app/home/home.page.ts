import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Subscription } from 'rxjs';

import {
  IonApp,
  IonMenu, IonHeader, IonToolbar, IonTitle, IonContent,
  IonButtons, IonMenuButton, IonButton, IonIcon, IonLabel, IonChip, IonAvatar,
  IonAccordionGroup, IonAccordion, IonItem,
  IonCard, IonCardHeader, IonCardTitle, IonCardContent
} from '@ionic/angular/standalone';
import { NgIf } from '@angular/common';
import { AlertController } from '@ionic/angular';

import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    // Layout/menu
    IonMenu, IonHeader, IonToolbar, IonTitle, IonContent,
    IonButtons, IonMenuButton, IonButton, IonIcon, IonLabel, IonChip, IonAvatar,
    IonAccordionGroup, IonAccordion, IonItem,
    // Cards/otros
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    // Angular
    NgIf, RouterLink
  ],
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss']
})
export class HomePage implements OnInit, OnDestroy {
  isLogged = false;
  private sub?: Subscription;

  constructor(
    private auth: AuthService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  ngOnInit() {
    this.sub = this.auth.isLoggedIn$.subscribe(v => {
      this.isLogged = v;
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }

  async openProfile() {
    // Estético (no navega): simple alerta
    const alert = await this.alertCtrl.create({
      header: 'Perfil',
      message: 'Vista de perfil (estético).',
      buttons: ['OK']
    });
    await alert.present();
  }

  logout() {
    this.auth.logout();
    // tras logout el *ngIf mostrará la vista sin sesión
  }

  goToLogin() {
    this.router.navigateByUrl('/login');
  }

  goToRegister() {
    this.router.navigateByUrl('/register');
  }
}
