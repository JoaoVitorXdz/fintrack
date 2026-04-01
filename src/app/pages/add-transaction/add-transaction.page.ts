import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { AlertController } from '@ionic/angular';
import { TransactionService } from '../../services/transaction.service';

@Component({
  selector: 'app-add-transaction',
  templateUrl: './add-transaction.page.html',
  styleUrls: ['./add-transaction.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonicModule]
})
export class AddTransactionPage {
  description = '';
  amount: number = 0;
  type: 'receita' | 'despesa' = 'despesa';
  category = '';
  date = new Date().toISOString().split('T')[0];
  loading = false;

  categories = {
    receita: ['Salário', 'Freelance', 'Investimentos', 'Outros'],
    despesa: ['Alimentação', 'Transporte', 'Moradia', 'Saúde', 'Lazer', 'Educação', 'Outros']
  };

  constructor(
    private transactionService: TransactionService,
    private router: Router,
    private alertCtrl: AlertController
  ) {}

  get currentCategories() {
    return this.categories[this.type];
  }

  async save() {
    if (!this.description || !this.amount || !this.category) {
      const alert = await this.alertCtrl.create({
        header: 'Atenção',
        message: 'Preencha todos os campos',
        buttons: ['OK']
      });
      await alert.present();
      return;
    }

    this.loading = true;
    try {
      await this.transactionService.create({
        description: this.description,
        amount: this.amount,
        type: this.type,
        category: this.category,
        date: this.date
      });
      this.router.navigate(['/home']);
    } catch (error: any) {
      const alert = await this.alertCtrl.create({
        header: 'Erro',
        message: error.message,
        buttons: ['OK']
      });
      await alert.present();
    } finally {
      this.loading = false;
    }
  }
}