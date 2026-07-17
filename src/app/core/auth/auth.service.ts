import { computed, inject, Injectable, signal } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { delay } from 'rxjs/operators';
import { User, UserRole } from '../../shared/models/user.model';
import { StorageService } from '../services/storage.service';

interface StoredSession { user: User; token: string; }

const DEMO_USERS: Array<User & { password: string }> = [
  { id: 'user-001', name: 'Ava Customer', email: 'customer@shopsphere.local', password: 'password123', role: 'customer' },
  { id: 'user-002', name: 'Sam Seller', email: 'seller@shopsphere.local', password: 'password123', role: 'seller' },
  { id: 'user-003', name: 'Alex Admin', email: 'admin@shopsphere.local', password: 'password123', role: 'admin' },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storage = inject(StorageService);
  private readonly sessionState = signal<StoredSession | null>(this.restoreSession());
  readonly currentUser = computed(() => this.sessionState()?.user ?? null);
  readonly isLoggedIn = computed(() => this.sessionState() !== null);
  readonly token = computed(() => this.sessionState()?.token ?? null);

  login(email: string, password: string): Observable<User> {
    const match = DEMO_USERS.find((user) => user.email === email.trim().toLowerCase() && user.password === password);
    if (!match) return throwError(() => new Error('Invalid email or password'));

    const { password: _password, ...user } = match;
    this.saveSession(user, `mock-jwt-${user.id}-${Date.now()}`);
    return of(user).pipe(delay(250));
  }

  register(name: string, email: string, password: string): Observable<User> {
    const user: User = { id: `user-${Date.now()}`, name: name.trim(), email: email.trim().toLowerCase(), role: 'customer' };
    this.saveSession(user, `mock-jwt-${user.id}-${Date.now()}`);
    return of(user).pipe(delay(250));
  }

  logout(): void {
    this.sessionState.set(null);
    this.storage.remove('shopsphere-session');
  }

  hasRole(roles: UserRole | UserRole[]): boolean {
    const allowed = Array.isArray(roles) ? roles : [roles];
    return !!this.currentUser() && allowed.includes(this.currentUser()!.role);
  }

  private saveSession(user: User, token: string): void {
    const session = { user, token };
    this.sessionState.set(session);
    this.storage.set('shopsphere-session', JSON.stringify(session));
  }

  private restoreSession(): StoredSession | null {
    const raw = this.storage.get('shopsphere-session');
    if (!raw) return null;
    try { return JSON.parse(raw) as StoredSession; } catch { return null; }
  }
}
