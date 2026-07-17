import { inject, Injectable } from '@angular/core';
import { AppStore, Theme } from '../../store/app.store';

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly appStore = inject(AppStore);

  readonly theme = this.appStore.theme;
  readonly isDarkTheme = this.appStore.isDarkTheme;

  setTheme(theme: Theme): void {
    this.appStore.setTheme(theme);
  }

  toggleTheme(): void {
    this.appStore.toggleTheme();
  }
}
