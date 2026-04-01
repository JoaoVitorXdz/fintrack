import { Component, OnInit, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';
import { Chart, registerables } from 'chart.js';
import { TransactionService, Transaction } from '../../services/transaction.service';

Chart.register(...registerables);

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class DashboardPage implements OnInit {
  @ViewChild('pieCanvas') pieCanvas!: ElementRef;
  @ViewChild('barCanvas') barCanvas!: ElementRef;

  transactions: Transaction[] = [];
  pieChart: any;
  barChart: any;

  get totalReceitas() {
    return this.transactions.filter(t => t.type === 'receita').reduce((sum, t) => sum + t.amount, 0);
  }

  get totalDespesas() {
    return this.transactions.filter(t => t.type === 'despesa').reduce((sum, t) => sum + t.amount, 0);
  }

  get saldo() {
    return this.totalReceitas - this.totalDespesas;
  }

  constructor(
    private transactionService: TransactionService,
    private router: Router
  ) {}

  async ngOnInit() {
    this.transactions = await this.transactionService.getAll();
  }

  async ionViewDidEnter() {
    this.transactions = await this.transactionService.getAll();
    this.buildPieChart();
    this.buildBarChart();
  }

  buildPieChart() {
    if (this.pieChart) this.pieChart.destroy();

    const despesas = this.transactions.filter(t => t.type === 'despesa');
    const categories: { [key: string]: number } = {};

    despesas.forEach(t => {
      categories[t.category] = (categories[t.category] || 0) + t.amount;
    });

    this.pieChart = new Chart(this.pieCanvas.nativeElement, {
      type: 'doughnut',
      data: {
        labels: Object.keys(categories),
        datasets: [{
          data: Object.values(categories),
          backgroundColor: [
            '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0',
            '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF'
          ]
        }]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            position: 'bottom',
            labels: { color: '#ffffff' }
          }
        }
      }
    });
  }

  buildBarChart() {
    if (this.barChart) this.barChart.destroy();

    const months: { [key: string]: { receita: number, despesa: number } } = {};

    this.transactions.forEach(t => {
      const month = t.date.substring(0, 7);
      if (!months[month]) months[month] = { receita: 0, despesa: 0 };
      months[month][t.type] += t.amount;
    });

    const labels = Object.keys(months).sort();

    this.barChart = new Chart(this.barCanvas.nativeElement, {
      type: 'bar',
      data: {
        labels,
        datasets: [
          {
            label: 'Receitas',
            data: labels.map(m => months[m].receita),
            backgroundColor: '#2dd36f'
          },
          {
            label: 'Despesas',
            data: labels.map(m => months[m].despesa),
            backgroundColor: '#eb445a'
          }
        ]
      },
      options: {
        responsive: true,
        plugins: {
          legend: {
            labels: { color: '#ffffff' }
          }
        },
        scales: {
          x: { ticks: { color: '#ffffff' } },
          y: { ticks: { color: '#ffffff' } }
        }
      }
    });
  }

  goBack() {
    this.router.navigate(['/home']);
  }
}