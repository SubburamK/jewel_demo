import { Injectable, inject } from '@angular/core';
import { Product } from '../models/demo.models';
import { PricingSnapshot } from '../models/business.models';

export interface PricingConfig { gstRate: number; diamondRatePerCarat: number; colouredStoneRatePerGram: number; otherCharges: number; }

@Injectable({ providedIn: 'root' })
export class PricingService {
  private readonly config: PricingConfig = { gstRate: 0.03, diamondRatePerCarat: 42000, colouredStoneRatePerGram: 1600, otherCharges: 0 };

  breakdown(product: Product, discount = 0, goldRate = 6825, silverRate = 89, platinumRate = 3200, gstRate = this.config.gstRate): PricingSnapshot {
    const purityFactor: Record<string, number> = { '24K': 1, '22K': 0.916, '18K': 0.75, '14K': 0.585, '925': 0.925, '950': 0.95 };
    const rate = product.metal === 'Silver' ? silverRate : product.metal === 'Platinum' ? platinumRate : goldRate * (purityFactor[product.purity] ?? 0.916);
    const metalValue = product.fixedPrice ?? product.netWeight * rate;
    const makingCharges = product.makingCharge;
    const wastageCharges = product.fixedPrice ? 0 : metalValue * product.wastagePercent / 100;
    const stoneValue = product.metal === 'Diamond' ? product.diamondCarat * this.config.diamondRatePerCarat : product.stoneWeight * this.config.colouredStoneRatePerGram;
    const subtotal = product.fixedPrice ?? metalValue + makingCharges + wastageCharges + stoneValue + this.config.otherCharges;
    const gst = Math.round(subtotal * gstRate);
    const finalPrice = Math.max(0, Math.round(subtotal + gst - discount));
    return { metalRate: rate, metalValue: this.round(metalValue), makingCharges: this.round(makingCharges), wastageCharges: this.round(wastageCharges), stoneValue: this.round(stoneValue), otherCharges: this.config.otherCharges, subtotal: this.round(subtotal), gstRate, gst: this.round(gst), discount: this.round(discount), finalPrice, capturedAt: new Date().toISOString() };
  }

  private round(value: number): number { return Math.round((value + Number.EPSILON) * 100) / 100; }
}
