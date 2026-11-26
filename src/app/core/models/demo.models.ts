export type MetalType = 'Gold' | 'Silver' | 'Diamond' | 'Platinum';
export type ProductStatus = 'Active' | 'Draft' | 'Inactive';
export type OrderStatus = 'Pending' | 'Confirmed' | 'Processing' | 'Shipped' | 'Delivered' | 'Cancelled' | 'Returned';
export type PaymentStatus = 'Paid' | 'Pending' | 'Failed' | 'Refunded';
export type DemoRole = 'Super Admin' | 'Manager' | 'Sales Executive' | 'Inventory Manager' | 'Accountant';
import type { Attendance, AuditLog, Category, Collection, CompanySettings, CustomDesignRequest, DemoNotification, Employee, Expense, Hallmark, LeaveRequest, MetalRate, Offer, Payroll, Payment, Purchase, ReturnRequest, Sale, StockTransfer, Supplier } from './business.models';
export interface Product {
  id: string; name: string; sku: string; category: string; collection: string; metal: MetalType;
  purity: string; grossWeight: number; netWeight: number; stoneWeight: number; stoneType: string;
  diamondCarat: number; makingCharge: number; wastagePercent: number; fixedPrice?: number;
  stock: number; reorderLevel: number; status: ProductStatus; isNew: boolean; isBestseller: boolean;
  description: string; image: string; barcode?: string; designCode?: string; huid?: string; size?: string; clarity?: string; colour?: string; cut?: string; certification?: string; stoneCount?: number; costPrice?: number; sellingPrice?: number; images?: string[];
}
export interface Customer { id: string; name: string; email: string; phone: string; city: string; totalSpent: number; }
export interface Order { id: string; customerId: string; customerName: string; date: string; status: OrderStatus; paymentStatus: PaymentStatus; total: number; paymentMethod?: string; addressSnapshot?: string; couponCode?: string; items: { productId: string; name: string; quantity: number; price: number; pricingSnapshot?: import('./business.models').PricingSnapshot }[]; }
export interface Coupon { code: string; name: string; type: 'percent' | 'fixed'; value: number; minimum: number; active: boolean; }
export interface StockMovement { id: string; productId: string; productName: string; type: 'Opening' | 'Sale' | 'Purchase' | 'Adjustment' | 'Return'; quantity: number; date: string; note: string; }
export interface DemoState { products: Product[]; customers: Customer[]; orders: Order[]; coupons: Coupon[]; movements: StockMovement[]; goldRate: number; silverRate: number; authenticated: boolean; role: DemoRole; wishlist: string[]; cart: { productId: string; quantity: number }[]; appliedCoupon?: string; categories: Category[]; collections: Collection[]; suppliers: Supplier[]; employees: Employee[]; purchases: Purchase[]; sales: Sale[]; offers: Offer[]; expenses: Expense[]; attendance: Attendance[]; leaveRequests: LeaveRequest[]; payroll: Payroll[]; rates: MetalRate[]; hallmarks: Hallmark[]; customRequests: CustomDesignRequest[]; notifications: DemoNotification[]; settings: CompanySettings; stockTransfers: StockTransfer[]; returns: ReturnRequest[]; payments: Payment[]; auditLogs: AuditLog[]; }
