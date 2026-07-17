import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { computed, effect, inject, Injectable, OnDestroy, PLATFORM_ID, signal } from '@angular/core';

export type Theme = 'light' | 'dark';

@Injectable({
  providedIn: 'root',
})
export class AppStore implements OnDestroy {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);
  private readonly window = this.document.defaultView;
  private readonly isBrowser = isPlatformBrowser(this.platformId);
  private readonly themeState = signal<Theme>('light');
  private readonly loadingState = signal(false);
  private readonly isMobileState = signal(false);

  readonly theme = this.themeState.asReadonly();
  readonly isDarkTheme = computed(() => this.themeState() === 'dark');
  readonly loading = this.loadingState.asReadonly();
  readonly isMobile = this.isMobileState.asReadonly();

  private readonly handleResize = (): void => {
    this.isMobileState.set((this.window?.innerWidth ?? 0) < 768);
  };

  constructor() {
    if (this.isBrowser) {
      this.themeState.set(this.getInitialTheme());
      this.handleResize();
      this.window?.addEventListener('resize', this.handleResize);
    }

    effect(() => {
      const theme = this.themeState();
      if (!this.isBrowser) return;

      this.document.documentElement.setAttribute('data-theme', theme);
      this.window?.localStorage.setItem('shopsphere-theme', theme);
    });
  }

  setTheme(theme: Theme): void {
    this.themeState.set(theme);
  }

  toggleTheme(): void {
    this.setTheme(this.themeState() === 'light' ? 'dark' : 'light');
  }

  setLoading(loading: boolean): void {
    this.loadingState.set(loading);
  }

  ngOnDestroy(): void {
    if (this.isBrowser) {
      this.window?.removeEventListener('resize', this.handleResize);
    }
  }

  private getInitialTheme(): Theme {
    const savedTheme = this.window?.localStorage.getItem('shopsphere-theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;

    return this.window?.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
}
