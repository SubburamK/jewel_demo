import { TestBed } from '@angular/core/testing';
import { DemoStoreService } from './demo-store.service';

describe('DemoStoreService shared storefront and ERP state', () => {
  let store: DemoStoreService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [DemoStoreService] });
    store = TestBed.inject(DemoStoreService);
    store.reset();
  });

  it('adds a storefront item to the shared cart and decrements stock at checkout', () => {
    const product = store.state().products[0];
    const originalStock = product.stock;
    const originalOrderCount = store.state().orders.length;

    store.addToCart(product.id);
    expect(store.cartCount()).toBe(1);

    const orderId = store.createOrder('Demo Customer', 'new-customer@example.in', '9876543210', 'Jaipur, Rajasthan');
    expect(orderId).toBeTruthy();
    expect(store.state().orders.length).toBe(originalOrderCount + 1);
    expect(store.state().orders[0].id).toBe(orderId);
    expect(store.state().products.find(item => item.id === product.id)?.stock).toBe(originalStock - 1);
    expect(store.cartCount()).toBe(0);
  });

  it('uses the configured GST percentage and shipping fee in the persisted order total', () => {
    const product = store.state().products[0];
    store.updateCompanySettings({ ...store.state().settings, gstRate: 3, shippingCharge: 475, freeShippingThreshold: 1000000 });
    store.addToCart(product.id);
    const orderId = store.createOrder('Demo Customer', 'new-customer@example.in', '9876543210', 'Jaipur, Rajasthan');
    const order = store.state().orders.find(item => item.id === orderId)!;
    const snapshot = order.items[0].pricingSnapshot!;
    const expectedPrice = Math.round(snapshot.subtotal * 1.03);
    expect(snapshot.gstRate).toBe(0.03);
    expect(order.total).toBe(expectedPrice + 475);
    expect(store.state().payments[0].amount).toBe(order.total);
  });

  it('recalculates shared storefront prices when the ERP changes a metal rate', () => {
    const product = store.state().products.find(item => item.metal === 'Gold')!;
    const initialPrice = store.price(product);
    store.updateRates(store.state().goldRate + 100, store.state().silverRate);
    expect(store.price(product)).toBeGreaterThan(initialPrice);
    expect(store.state().rates[0].ratePerGram).toBe(store.state().goldRate);
  });
});
