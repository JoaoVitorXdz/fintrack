import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.page.html',
  styleUrls: ['./register.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class RegisterPage {
  name = '';
  email = '';
  password = '';
  loading = false;

  constructor(
    private auth: AuthService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  async register() {
    if (!this.name || !this.email || !this.password) {
      this.showAlert('Preencha todos os campos');
      return;
    }
    if (this.password.length < 6) {
      this.showAlert('A senha deve ter pelo menos 6 caracteres');
      return;
    }
    this.loading = true;
    try {
      await this.auth.register(this.name, this.email, this.password);
      const alert = await this.alertCtrl.create({
        header: 'Conta criada!',
        message: 'Verifique seu e-mail para confirmar o cadastro.',
        buttons: [{ text: 'OK', handler: () => this.router.navigate(['/login']) }]
      });
      await alert.present();
    } catch (error: any) {
      this.showAlert(error.message || 'Erro ao criar conta');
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