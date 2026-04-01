import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { SupabaseService } from './supabase.service';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(
    private supabase: SupabaseService,
    private router: Router
  ) {}

  async register(name: string, email: string, password: string) {
    const { data, error } = await this.supabase.client.auth.signUp({
      email,
      password,
      options: { data: { name } }
    });
    if (error) throw error;
    return data;
  }

  async login(email: string, password: string) {
    const { data, error } = await this.supabase.client.auth.signInWithPassword({
      email,
      password
    });
    if (error) throw error;
    return data;
  }

  async logout() {
    await this.supabase.client.auth.signOut();
    this.router.navigate(['/login']);
  }

  async getSession() {
    const { data } = await this.supabase.client.auth.getSession();
    return data.session;
  }

  async getUser() {
    const { data } = await this.supabase.client.auth.getUser();
    return data.user;
  }
}