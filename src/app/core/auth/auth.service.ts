import { Injectable, computed, inject } from '@angular/core';
import { DemoRole } from '../models/demo.models';
import { DemoStoreService } from '../services/demo-store.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly store = inject(DemoStoreService);
  readonly authenticated = computed(() => this.store.state().authenticated);
  readonly role = computed(() => this.store.state().role);

  login(username: string, password: string, role: DemoRole): boolean { return this.store.login(username, password, role); }
  logout(): void { this.store.logout(); }
}
