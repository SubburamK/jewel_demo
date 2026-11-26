import { Injectable, inject } from '@angular/core';
import { DemoRole } from '../models/demo.models';
import { AuthService } from './auth.service';

const roleModules: Record<DemoRole, readonly string[]> = {
  'Super Admin': ['*'],
  Manager: ['dashboard','products','categories','collections','inventory','purchases','suppliers','sales','pos','orders','customers','employees','attendance','payroll','coupons','offers','returns','exchanges','rates','hallmarking','expenses','accounts','reports','notifications','settings'],
  'Sales Executive': ['dashboard','pos','sales','orders','customers','products'],
  'Inventory Manager': ['dashboard','products','categories','collections','inventory','stock-transfer','purchases','suppliers','hallmarking','reports'],
  Accountant: ['dashboard','purchases','suppliers','sales','expenses','accounts','payroll','reports'],
};

@Injectable({ providedIn: 'root' })
export class PermissionService {
  private readonly auth = inject(AuthService);
  canAccess(module: string): boolean { const role = this.auth.role(); return roleModules[role].includes('*') || roleModules[role].includes(module); }
}
