import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { inject, Injectable, PLATFORM_ID } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class StorageService {
  private readonly document = inject(DOCUMENT);
  private readonly platformId = inject(PLATFORM_ID);

  get(key: string): string | null {
    return isPlatformBrowser(this.platformId) ? this.document.defaultView?.localStorage.getItem(key) ?? null : null;
  }

  set(key: string, value: string): void {
    if (isPlatformBrowser(this.platformId)) this.document.defaultView?.localStorage.setItem(key, value);
  }

  remove(key: string): void {
    if (isPlatformBrowser(this.platformId)) this.document.defaultView?.localStorage.removeItem(key);
  }
}
