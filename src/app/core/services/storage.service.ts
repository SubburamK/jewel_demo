import { Injectable } from '@angular/core';

/** Safe, versioned browser persistence for the frontend-only demo. */
@Injectable({ providedIn: 'root' })
export class StorageService {
  get<T>(key: string): T | null {
    if (typeof localStorage === 'undefined') return null;
    try {
      const raw = localStorage.getItem(key);
      return raw === null ? null : JSON.parse(raw) as T;
    } catch {
      return null;
    }
  }

  set<T>(key: string, value: T): void {
    if (typeof localStorage === 'undefined') return;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* Storage may be disabled or full. */ }
  }

  has(key: string): boolean {
    return typeof localStorage !== 'undefined' && localStorage.getItem(key) !== null;
  }

  remove(key: string): void {
    if (typeof localStorage !== 'undefined') localStorage.removeItem(key);
  }

  clear(): void {
    if (typeof localStorage !== 'undefined') localStorage.clear();
  }

  reset(keys: readonly string[]): void {
    for (const key of keys) this.remove(key);
  }
}
