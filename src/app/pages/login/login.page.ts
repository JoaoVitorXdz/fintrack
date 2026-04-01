import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule, RouterModule]
})
export class LoginPage {
  email = '';
  password = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  async login() {
    if (!this.email || !this.password) {
      this.showAlert('Preencha todos os campos');
      return;
    }
    this.loading = true;
    try {
      await this.auth.login(this.email, this.password);
      this.router.navigate(['/home']);
    } catch (error: any) {
      this.showAlert(error.message || 'Erro ao fazer login');
    } finally {
      this.loading = false;
    }
  }

  async showAlert(message: string) {
    const alert = await this.alertCtrl.create({
      header: 'Atenção',
      message,
      buttons: ['OK']
    });
    await alert.present();
  }
}