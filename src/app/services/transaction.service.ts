import { Injectable } from '@angular/core';
import { SupabaseService } from './supabase.service';
import { AuthService } from './auth.service';

export interface Transaction {
  id?: string;
  user_id?: string;
  description: string;
  amount: number;
  type: 'receita' | 'despesa';
  category: string;
  date: string;
}

@Injectable({ providedIn: 'root' })
export class TransactionService {

  constructor(
    private supabase: SupabaseService,
    private auth: AuthService
  ) {}

  async getAll() {
    const user = await this.auth.getUser();
    const { data, error } = await this.supabase.client
      .from('transactions')
      .select('*')
      .eq('user_id', user!.id)
      .order('date', { ascending: false });
    if (error) throw error;
    return data;
  }

  async create(transaction: Transaction) {
    const user = await this.auth.getUser();
    const { data, error } = await this.supabase.client
      .from('transactions')
      .insert({ ...transaction, user_id: user!.id });
    if (error) throw error;
    return data;
  }

  async update(id: string, transaction: Partial<Transaction>) {
    const { data, error } = await this.supabase.client
      .from('transactions')
      .update(transaction)
      .eq('id', id);
    if (error) throw error;
    return data;
  }

  async delete(id: string) {
    const { error } = await this.supabase.client
      .from('transactions')
      .delete()
      .eq('id', id);
    if (error) throw error;
  }
}