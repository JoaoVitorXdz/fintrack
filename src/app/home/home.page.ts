import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { TransactionService, Transaction } from '../services/transaction.service';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class HomePage implements OnInit {
  transactions: Transaction[] = [];
  loading = true;

  get totalReceitas() {
    return this.transactions
      .filter(t => t.type === 'receita')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get totalDespesas() {
    return this.transactions
      .filter(t => t.type === 'despesa')
      .reduce((sum, t) => sum + t.amount, 0);
  }

  get saldo() {
    return this.totalReceitas - this.totalDespesas;
  }

  constructor(
    private transactionService: TransactionService,
    private auth: AuthService,
    public router: Router,
    private alertCtrl: AlertController
  ) {}

  async ngOnInit() {
    await this.loadTransactions();
  }

  async ionViewWillEnter() {
    await this.loadTransactions();
  }

  async loadTransactions() {
    this.loading = true;
    try {
      this.transactions = await this.transactionService.getAll();
    } catch (error: any) {
      console.error(error);
    } finally {
      this.loading = false;
    }
  }

  async deleteTransaction(id: string) {
    const alert = await this.alertCtrl.create({
      header: 'Confirmar',
      message: 'Deseja excluir esta transação?',
      buttons: [
        { text: 'Cancelar', role: 'cancel' },
        {
          text: 'Excluir',
          role: 'destructive',
          handler: async () => {
            await this.transactionService.delete(id);
            await this.loadTransactions();
          }
        }
      ]
    });
    await alert.present();
  }

  goToAdd() {
    this.router.navigate(['/add-transaction']);
  }

  async logout() {
    await this.auth.logout();
  }
}