import { Injectable, computed, inject, signal } from '@angular/core';
import { DemoNotification } from '../models/business.models';
import { DemoStoreService } from './demo-store.service';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly store = inject(DemoStoreService);
  readonly items = computed(() => this.store.state().notifications);
  readonly unreadCount = computed(() => this.items().filter(item => !item.read).length);
  readonly latestMessage = signal('');

  push(title: string, message: string, category: DemoNotification['category'] = 'System'): void {
    const item: DemoNotification = { id: `NTF-${Date.now()}`, title, message, category, createdAt: new Date().toISOString(), read: false };
    this.store.updateState(state => ({ ...state, notifications: [item, ...state.notifications] }));
    this.latestMessage.set(message);
  }

  markRead(id: string): void { this.store.updateState(state => ({ ...state, notifications: state.notifications.map(item => item.id === id ? { ...item, read: true } : item) })); }
}
