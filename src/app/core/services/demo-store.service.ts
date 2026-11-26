import { Injectable, computed, inject, signal } from '@angular/core';
import { DemoRole, DemoState, Product, StockMovement } from '../models/demo.models';
import { AuditLog, CustomDesignRequest, DemoNotification, Payment, Purchase, ReturnRequest, Sale } from '../models/business.models';
import { StorageService } from './storage.service';
import { PricingService } from './pricing.service';
import { DEMO_ATTENDANCE, DEMO_CATEGORIES, DEMO_COLLECTIONS, DEMO_EMPLOYEES, DEMO_EXPENSES, DEMO_HALLMARKS, DEMO_OFFERS, DEMO_PAYROLL, DEMO_PURCHASES, DEMO_RATES, DEMO_SALES, DEMO_SETTINGS, DEMO_SUPPLIERS, collectionImage } from '../../mock-data/business.mock';

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=85`;
const categories = ['Rings', 'Necklaces', 'Earrings', 'Bangles', 'Bracelets', 'Pendants', 'Chains', 'Bridal Sets', 'Anklets', 'Mangalsutra', 'Nose Pins', 'Gold Coins'];
const designs = ['Temple Bloom', 'Mira Solitaire', 'Aarohi Heritage', 'Saanvi Petal', 'Meher Polki', 'Ira Elegance', 'Kundan Noor', 'Tara Filigree', 'Anaya Classic', 'Diya Radiance', 'Veda Antique', 'Rhea Modern', 'Zoya Pearl', 'Amara Grace', 'Nitya Lotus'];
const photos = ['photo-1617038220319-276d3cfab638','photo-1599643478518-a784e5dc4c8f','photo-1611652022419-a9419f74343d','photo-1605100804763-247f67b3557e','photo-1535632066927-ab7c9ab60908','photo-1611591437281-460bfbe1220a'];
const initialProducts: Product[] = Array.from({ length: 60 }, (_, i) => {
  const metal = (i % 9 === 4 ? 'Silver' : i % 7 === 3 ? 'Diamond' : 'Gold') as Product['metal'];
  const weight = +(2.8 + ((i * 17) % 230) / 10).toFixed(2);
  return { id: `JW-${String(i + 1).padStart(4, '0')}`, name: `${designs[i % designs.length]} ${categories[i % categories.length].slice(0, -1)}`, sku: `JH-${String(2400 + i)}`, category: categories[i % categories.length], collection: ['Bridal', 'Daily Wear', 'Temple', 'Modern', 'Wedding', 'Antique', 'Festival', 'Office Wear'][i % 8], metal, purity: metal === 'Silver' ? '925' : metal === 'Diamond' ? '18K' : ['22K', '18K', '14K'][i % 3], grossWeight: weight, netWeight: +(weight - 0.15).toFixed(2), stoneWeight: +(0.1 + (i % 9) * 0.08).toFixed(2), stoneType: metal === 'Diamond' ? 'Natural Diamond' : i % 2 ? 'Ruby' : 'Polki', diamondCarat: metal === 'Diamond' ? +(0.35 + (i % 8) * 0.12).toFixed(2) : 0, makingCharge: 850 + (i % 5) * 300, wastagePercent: 3 + (i % 4), stock: 2 + (i * 7) % 22, reorderLevel: 5, status: 'Active', isNew: i < 12, isBestseller: i % 4 === 0, description: 'Thoughtfully crafted by master artisans, this heirloom-inspired design brings timeless Indian craftsmanship into your everyday.', image: image(`${photos[i % photos.length]}`) };
});
const initial: DemoState = {
  products: initialProducts,
  customers: Array.from({ length: 15 }, (_, i) => ({ id: `CUS-${1001 + i}`, name: ['Aarav Sharma','Meera Iyer','Ishita Kapoor','Rohan Mehta','Ananya Rao','Kabir Shah','Diya Nair','Vivaan Desai','Aditi Menon','Arjun Reddy','Kiara Jain','Reyansh Gupta','Saanvi Bose','Advik Patel','Myra Khanna'][i], email: `customer${i + 1}@example.in`, phone: `98${String(12345600 + i)}`, city: ['Mumbai','Chennai','Bengaluru','Jaipur','Pune'][i % 5], totalSpent: 18500 + i * 12400 })),
  orders: Array.from({ length: 20 }, (_, i) => ({ id: `JH-${String(30241 + i)}`, customerId: `CUS-${1001 + i % 15}`, customerName: ['Aarav Sharma','Meera Iyer','Ishita Kapoor','Rohan Mehta','Ananya Rao'][i % 5], date: new Date(Date.now() - i * 86400000).toISOString(), status: (['Delivered','Processing','Confirmed','Pending','Shipped'][i % 5]) as DemoState['orders'][number]['status'], paymentStatus: i % 4 ? 'Paid' : 'Pending', total: 12500 + i * 3850, items: [{ productId: initialProducts[i].id, name: initialProducts[i].name, quantity: 1, price: 12500 + i * 3850 }] })),
  coupons: [{ code: 'WELCOME10', name: 'A little welcome', type: 'percent', value: 10, minimum: 10000, active: true }, { code: 'MAKING15', name: 'Celebration on us', type: 'percent', value: 15, minimum: 25000, active: true }, { code: 'FESTIVE2000', name: 'Festive edit', type: 'fixed', value: 2000, minimum: 50000, active: true }],
  movements: initialProducts.slice(0, 25).map((p, i) => ({ id: `MOV-${i + 1}`, productId: p.id, productName: p.name, type: 'Opening', quantity: p.stock, date: new Date(Date.now() - i * 86400000).toISOString(), note: 'Opening stock' })),
  goldRate: 6825, silverRate: 89, authenticated: false, role: 'Super Admin', wishlist: [], cart: [], categories: DEMO_CATEGORIES, collections: DEMO_COLLECTIONS, suppliers: DEMO_SUPPLIERS, employees: DEMO_EMPLOYEES, purchases: DEMO_PURCHASES, sales: DEMO_SALES, offers: DEMO_OFFERS, expenses: DEMO_EXPENSES, attendance: DEMO_ATTENDANCE, leaveRequests: [], payroll: DEMO_PAYROLL, rates: DEMO_RATES, hallmarks: DEMO_HALLMARKS, customRequests: [], notifications: [], settings: DEMO_SETTINGS, stockTransfers: [], returns: [], payments: [], auditLogs: []
};
const KEY = 'jewel-house-demo:v2:state';
const LEGACY_KEY = 'jewel-house-demo:v1';

@Injectable({ providedIn: 'root' })
export class DemoStoreService {
  private readonly storage = inject(StorageService);
  private readonly pricing = inject(PricingService);
  private nextReference(prefix: string): string { return `${prefix}-${Date.now().toString().slice(-8)}-${Math.floor(Math.random() * 90 + 10)}`; }
  readonly state = signal<DemoState>(this.load());
  constructor() { if (!this.storage.has(KEY)) this.storage.set(KEY, this.state()); }
  readonly products = computed(() => this.state().products);
  readonly activeProducts = computed(() => this.state().products.filter(p => p.status === 'Active'));
  readonly cartCount = computed(() => this.state().cart.reduce((sum, line) => sum + line.quantity, 0));
  readonly cartTotal = computed(() => this.state().cart.reduce((sum, line) => sum + this.price(this.state().products.find(p => p.id === line.productId)!) * line.quantity, 0));
  readonly lowStock = computed(() => this.state().products.filter(p => p.stock <= p.reorderLevel).length);
  readonly revenue = computed(() => this.state().orders.filter(o => !['Cancelled','Returned'].includes(o.status)).reduce((sum, order) => sum + order.total, 0));
  private load(): DemoState {
    const saved = this.storage.get<Partial<DemoState>>(KEY) ?? this.storage.get<Partial<DemoState>>(LEGACY_KEY);
    if (!saved || !Array.isArray(saved.products) || !Array.isArray(saved.orders)) return initial;
    const collections = Array.isArray(saved.collections) ? saved.collections.map((collection,index) => ({ ...collection, image: !collection.image || collection.image.includes('photo-1599643478518-a784e5dc4c8f') ? collectionImage(index) : collection.image })) : initial.collections;
    return { ...initial, ...saved, collections };
  }
  private commit(next: DemoState): void { this.state.set(next); this.storage.set(KEY, next); this.storage.remove(LEGACY_KEY); }
  updateState(updater:(state:DemoState)=>DemoState):void{this.commit(updater(this.state()));}
  price(product: Product): number { const s=this.state();const platinum=s.rates.find(rate=>rate.metal==='Platinum')?.ratePerGram??3200;return this.pricing.breakdown(product,0,s.goldRate,s.silverRate,platinum,s.settings.gstRate/100).finalPrice; }
  addToCart(id: string): void {
    const s = this.state(); const p = s.products.find(x => x.id === id); if (!p || p.status !== 'Active' || p.stock < 1) return;
    const found = s.cart.find(line => line.productId === id);
    this.commit({ ...s, cart: found ? s.cart.map(x => x.productId === id ? { ...x, quantity: Math.min(p.stock, x.quantity + 1) } : x) : [...s.cart, { productId: id, quantity: 1 }] });
  }
  applyCoupon(code: string): { valid: boolean; discount: number; message: string } {
    const s = this.state(); const normalized = code.trim().toUpperCase(); const coupon = s.coupons.find(item => item.code === normalized && item.active && this.cartTotal() >= item.minimum);
    if (!coupon) { this.commit({ ...s, appliedCoupon: undefined }); return { valid: false, discount: 0, message: 'That code is not valid for this order.' }; }
    const discount = Math.min(this.cartTotal(), coupon.type === 'percent' ? Math.round(this.cartTotal() * coupon.value / 100) : coupon.value);
    this.commit({ ...s, appliedCoupon: coupon.code }); return { valid: true, discount, message: `${coupon.code} applied.` };
  }
  clearCoupon(): void { this.commit({ ...this.state(), appliedCoupon: undefined }); }
  get appliedDiscount(): number { const s=this.state(); const coupon=s.coupons.find(item=>item.code===s.appliedCoupon&&item.active); if(!coupon)return 0; return Math.min(this.cartTotal(),coupon.type==='percent'?Math.round(this.cartTotal()*coupon.value/100):coupon.value); }
  setCartQuantity(id: string, quantity: number): void { const s=this.state(); const p=s.products.find(item=>item.id===id); const capped=p?Math.min(quantity,p.stock):0; this.commit({ ...s, cart: capped < 1 ? s.cart.filter(x => x.productId !== id) : s.cart.map(x => x.productId === id ? { ...x, quantity: capped } : x) }); }
  clearCart(): void { this.commit({ ...this.state(), cart: [], appliedCoupon: undefined }); }
  toggleWishlist(id: string): void { const s = this.state(); this.commit({ ...s, wishlist: s.wishlist.includes(id) ? s.wishlist.filter(x => x !== id) : [...s.wishlist, id] }); }
  saveProduct(product: Product): void { const s = this.state(); const exists = s.products.some(x => x.id === product.id); this.commit({ ...s, products: exists ? s.products.map(x => x.id === product.id ? product : x) : [product, ...s.products] }); }
  deleteProduct(id: string): void { const s = this.state(); this.commit({ ...s, products: s.products.filter(p => p.id !== id) }); }
  updateRates(goldRate: number, silverRate: number): void { const s=this.state();const timestamp=new Date().toISOString();const rates=[{id:`RATE-GOLD-24-${Date.now()}`,metal:'Gold' as const,purity:'24K',ratePerGram:goldRate,effectiveAt:timestamp,updatedBy:s.role},{id:`RATE-SILVER-925-${Date.now()}`,metal:'Silver' as const,purity:'925',ratePerGram:silverRate,effectiveAt:timestamp,updatedBy:s.role},...s.rates];this.commit({ ...s, goldRate, silverRate, rates }); }
  addCoupon(code: string, value: number, type: 'percent' | 'fixed', minimum: number): void { const s = this.state(); this.commit({ ...s, coupons: [{ code: code.toUpperCase(), name: 'New offer', type, value, minimum, active: true }, ...s.coupons] }); }
  createOrder(customerName: string, email: string, phone: string, address: string, couponCode = '', paymentMethod = 'UPI Demo'): string | null {
    const s = this.state(); if (!s.cart.length) return null;
    for (const line of s.cart) { const product=s.products.find(item=>item.id===line.productId); if(!product || product.stock<line.quantity || product.status!=='Active') return null; }
    const subtotal = this.cartTotal(); const normalizedCoupon=couponCode.trim().toUpperCase() || s.appliedCoupon; const coupon = s.coupons.find(c => c.code === normalizedCoupon && c.active && subtotal >= c.minimum);
    const discount = coupon ? Math.min(subtotal,coupon.type === 'percent' ? Math.round(subtotal * coupon.value / 100) : coupon.value) : 0;
    const id = this.nextReference('JH'); const customer = s.customers.find(c => c.email.toLowerCase() === email.toLowerCase()); const customerId = customer?.id ?? this.nextReference('CUS');
    const items = s.cart.map(line => { const p = s.products.find(x => x.id === line.productId)!; return { productId: p.id, name: p.name, quantity: line.quantity, price: this.price(p), pricingSnapshot: this.pricing.breakdown(p, Math.round(discount*line.quantity/Math.max(1,this.cartCount())),s.goldRate,s.silverRate,s.rates.find(rate=>rate.metal==='Platinum')?.ratePerGram??3200,s.settings.gstRate/100) }; });
    const tax = Math.round(Math.max(0,subtotal-discount)*s.settings.gstRate/100); const shipping = subtotal >= s.settings.freeShippingThreshold ? 0 : s.settings.shippingCharge; const order = { id, customerId, customerName, date: new Date().toISOString(), status: 'Confirmed' as const, paymentStatus: paymentMethod==='COD'?'Pending' as const:'Paid' as const, paymentMethod, addressSnapshot: address, couponCode: coupon?.code, total: Math.max(0, subtotal - discount + shipping), items };
    const products = s.products.map(p => { const line = s.cart.find(x => x.productId === p.id); return line ? { ...p, stock: p.stock - line.quantity } : p; });
    const movements: StockMovement[] = s.cart.map(line => { const p = s.products.find(x => x.id === line.productId)!; return { id: this.nextReference('MOV'), productId: p.id, productName: p.name, type: 'Sale', quantity: -line.quantity, date: new Date().toISOString(), note: `Website order ${id}` }; });
    const customers = customer ? s.customers.map(c => c.id === customerId ? { ...c, totalSpent: c.totalSpent + order.total } : c) : [{ id: customerId, name: customerName, email, phone, city: address.split(',').at(-1)?.trim() ?? '', totalSpent: order.total }, ...s.customers];
    const payment: Payment = { id:this.nextReference('PAY'),referenceId:id,direction:'In',method:paymentMethod==='COD'?'COD':paymentMethod.includes('Card')?'Card':paymentMethod.includes('Razorpay')?'Demo Gateway':'UPI',amount:order.total,date:new Date().toISOString(),status:paymentMethod==='COD'?'Pending':'Completed',note:'Customer website checkout demo' };
    this.commit({ ...s, products, customers, orders: [order, ...s.orders], movements: [...movements, ...s.movements], payments:[payment,...s.payments], cart: [], appliedCoupon: undefined });
    return id;
  }
  recordPurchase(purchase: Purchase): boolean { const s=this.state(); const products=s.products.map(product=>{const line=purchase.items.find(item=>item.productId===product.id);return line?{...product,stock:product.stock+line.quantity}:product;}); const movements:StockMovement[]=purchase.items.map(item=>({id:this.nextReference('MOV'),productId:item.productId,productName:item.nameSnapshot,type:'Purchase',quantity:item.quantity,date:new Date().toISOString(),note:`Purchase ${purchase.id}`})); const suppliers=s.suppliers.map(supplier=>supplier.id===purchase.supplierId?{...supplier,currentBalance:supplier.currentBalance+purchase.balance}:supplier); this.commit({...s,products,movements:[...movements,...s.movements],purchases:[purchase,...s.purchases],suppliers});return true; }
  recordSale(sale: Sale): boolean { const s=this.state(); for(const line of sale.items){const p=s.products.find(item=>item.id===line.productId);if(!p||p.stock<line.quantity)return false;} const products=s.products.map(product=>{const line=sale.items.find(item=>item.productId===product.id);return line?{...product,stock:product.stock-line.quantity}:product;}); const movements:StockMovement[]=sale.items.map(line=>({id:this.nextReference('MOV'),productId:line.productId,productName:line.nameSnapshot,type:'Sale',quantity:-line.quantity,date:new Date().toISOString(),note:`POS invoice ${sale.invoiceNumber}`})); const customer=s.customers.find(item=>item.id===sale.customerId); const customers=customer?s.customers.map(item=>item.id===customer.id?{...item,totalSpent:item.totalSpent+sale.total}:item):s.customers;this.commit({...s,products,movements:[...movements,...s.movements],sales:[sale,...s.sales],customers,payments:[...sale.payments,...s.payments]});return true; }
  updateOrderStatus(id: string, status: DemoState['orders'][number]['status']): void { const s = this.state(); this.commit({ ...s, orders: s.orders.map(o => o.id === id ? { ...o, status } : o) }); }
  addProduct(product: Product): void { this.saveProduct(product); const s = this.state(); this.commit({ ...s, movements: [{ id: `MOV-${Date.now()}`, productId: product.id, productName: product.name, type: 'Opening', quantity: product.stock, date: new Date().toISOString(), note: 'Product opening stock' }, ...s.movements] }); }
  adjustStock(id: string, delta: number, note: string): void { const s = this.state(); const p = s.products.find(x => x.id === id); if (!p || p.stock + delta < 0) return; this.commit({ ...s, products: s.products.map(x => x.id === id ? { ...x, stock: x.stock + delta } : x), movements: [{ id: `MOV-${Date.now()}`, productId: id, productName: p.name, type: delta >= 0 ? 'Purchase' : 'Adjustment', quantity: delta, date: new Date().toISOString(), note }, ...s.movements] }); }
  login(username: string, password: string, role: DemoRole): boolean { if (username !== 'admin' || password !== 'admin123') return false; this.commit({ ...this.state(), authenticated: true, role }); return true; }
  logout(): void { this.commit({ ...this.state(), authenticated: false }); }
  reset(): void { this.commit({ ...initial, products: initialProducts.map(p => ({ ...p })), collections: initial.collections.map((collection,index)=>({...collection,image:collectionImage(index)})), authenticated: false }); }
  addCustomRequest(request: CustomDesignRequest): void { const s = this.state(); this.commit({ ...s, customRequests: [request, ...s.customRequests] }); }
  updateCustomRequest(id:string,status:CustomDesignRequest['status']):void{const s=this.state();this.commit({...s,customRequests:s.customRequests.map(item=>item.id===id?{...item,status}:item)});}
  addReturnFromOrder(orderId:string,productId:string,reason:string):ReturnRequest|null{const s=this.state();const order=s.orders.find(item=>item.id===orderId);const line=order?.items.find(item=>item.productId===productId);if(!order||!line)return null;const request:ReturnRequest={id:this.nextReference('RET'),orderId,customerId:order.customerId,productId,quantity:line.quantity,reason,status:'Requested',createdAt:new Date().toISOString()};this.commit({...s,returns:[request,...s.returns]});return request;}
  addExpense(expense: import('../models/business.models').Expense): void { const s = this.state(); this.commit({ ...s, expenses: [expense, ...s.expenses] }); }
  deleteExpense(id: string): void { const s=this.state();this.commit({...s,expenses:s.expenses.filter(item=>item.id!==id)}); }
  addSupplier(supplier: import('../models/business.models').Supplier): void { const s=this.state();this.commit({...s,suppliers:[supplier,...s.suppliers]}); }
  addCollection(collection:import('../models/business.models').Collection):void{const s=this.state();this.commit({...s,collections:[collection,...s.collections]});}
  updateCollection(id:string,changes:Partial<import('../models/business.models').Collection>):void{const s=this.state();this.commit({...s,collections:s.collections.map(item=>item.id===id?{...item,...changes}:item)});}
  deleteCollection(id:string):void{const s=this.state();this.commit({...s,collections:s.collections.filter(item=>item.id!==id)});}
  addEmployee(employee: import('../models/business.models').Employee): void { const s=this.state();const payroll={id:`PAY-${employee.id}`,employeeId:employee.id,period:'June 2025',basicSalary:employee.salary,allowances:0,deductions:0,netPay:employee.salary,status:'Draft' as const};this.commit({...s,employees:[employee,...s.employees],payroll:[payroll,...s.payroll]}); }
  deactivateEmployee(id: string): void { const s=this.state();this.commit({...s,employees:s.employees.map(item=>item.id===id?{...item,status:'Inactive' as const}:item)}); }
  recordAttendance(attendance: import('../models/business.models').Attendance): void { const s=this.state();this.commit({...s,attendance:[attendance,...s.attendance]}); }
  updatePayroll(id:string,status:import('../models/business.models').Payroll['status']):void{const s=this.state();this.commit({...s,payroll:s.payroll.map(item=>item.id===id?{...item,status}:item)});}
  verifyHallmark(id:string):void{const s=this.state();this.commit({...s,hallmarks:s.hallmarks.map(item=>item.id===id?{...item,verificationStatus:'Verified' as const}:item)});}
  saveCustomer(customer: import('../models/business.models').CustomerProfile): void { const s = this.state(); const exists = s.customers.some(item => item.id === customer.id); this.commit({ ...s, customers: exists ? s.customers.map(item => item.id === customer.id ? { ...item, name: customer.name, email: customer.email, phone: customer.phone, city: customer.city, totalSpent: customer.totalSpent } : item) : [customer, ...s.customers] }); }
  addReturnRequest(request: ReturnRequest): void { const s = this.state(); this.commit({ ...s, returns: [request, ...s.returns] }); }
  inspectReturn(id: string, approved: boolean, notes: string): void { const s = this.state(); const request = s.returns.find(item => item.id === id); if (!request || !['Requested','Approved','Inspecting'].includes(request.status)) return; const returns = s.returns.map(item => item.id === id ? { ...item, status: approved ? 'Restocked' as const : 'Rejected' as const, inspectionNotes: notes } : item); if (!approved) { this.commit({ ...s, returns }); return; } const product = s.products.find(item => item.id === request.productId); if (!product) { this.commit({ ...s, returns }); return; } this.commit({ ...s, returns, products: s.products.map(item => item.id === product.id ? { ...item, stock: item.stock + request.quantity } : item), movements: [{ id: `MOV-${Date.now()}`, productId: product.id, productName: product.name, type: 'Return', quantity: request.quantity, date: new Date().toISOString(), note: `Inspected return ${id}` }, ...s.movements] }); }
  updateCompanySettings(settings: DemoState['settings']): void { this.commit({ ...this.state(), settings }); }
  addAuditLog(log: AuditLog): void { const s = this.state(); this.commit({ ...s, auditLogs: [log, ...s.auditLogs] }); }
  updateMetalRate(metal: 'Gold' | 'Silver' | 'Platinum', purity: string, ratePerGram: number): void { const s = this.state(); const rate: import('../models/business.models').MetalRate = { id: `RATE-${metal}-${purity}`, metal, purity, ratePerGram, effectiveAt: new Date().toISOString(), updatedBy: s.role }; const rates = [rate, ...s.rates.filter(item => item.id !== rate.id)]; this.commit({ ...s, rates, goldRate: metal === 'Gold' && purity === '24K' ? ratePerGram : s.goldRate, silverRate: metal === 'Silver' ? ratePerGram : s.silverRate }); }
}
