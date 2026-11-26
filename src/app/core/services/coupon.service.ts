import { Injectable, inject } from '@angular/core';
import { DemoStoreService } from './demo-store.service';

@Injectable({ providedIn: 'root' })
export class CouponService {
  private readonly store = inject(DemoStoreService);
  validate(code: string, subtotal: number): { valid: boolean; discount: number; reason?: string } {
    const coupon = this.store.state().coupons.find(item => item.code === code.trim().toUpperCase() && item.active);
    if (!coupon) return { valid: false, discount: 0, reason: 'Code is not active or does not exist.' };
    if (subtotal < coupon.minimum) return { valid: false, discount: 0, reason: `Minimum order is ₹${coupon.minimum.toLocaleString('en-IN')}.` };
    const discount = coupon.type === 'percent' ? subtotal * coupon.value / 100 : coupon.value;
    return { valid: true, discount: Math.min(subtotal, Math.round(discount)) };
  }
}
