import { Component, DestroyRef, inject, signal } from '@angular/core';
import { Header } from './components/header/header';
import { LoginComponent } from './components/login/login';
import { SupabaseService } from './services/supabase';
import { Main } from './components/main/main';

@Component({
  selector: 'app-root',
  imports: [Header, LoginComponent, Main],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected supabaseService = inject(SupabaseService);
  private destroyRef = inject(DestroyRef);

  protected readonly isLandscapeBlocked = signal(false);

  constructor() {
    if (typeof window === 'undefined') {
      return;
    }

    const mediaQuery = window.matchMedia('(orientation: landscape) and (max-height: 540px)');
    const syncOrientation = () => this.isLandscapeBlocked.set(mediaQuery.matches);

    syncOrientation();
    mediaQuery.addEventListener('change', syncOrientation);
    window.addEventListener('resize', syncOrientation);

    this.destroyRef.onDestroy(() => {
      mediaQuery.removeEventListener('change', syncOrientation);
      window.removeEventListener('resize', syncOrientation);
    });
  }
}
