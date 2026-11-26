import { Coupon, Customer, DemoRole, Order, Product, StockMovement } from './demo.models';

export type EntityStatus = 'Active' | 'Inactive' | 'Draft';
export type PurchaseStatus = 'Draft' | 'Received' | 'Partially Paid' | 'Paid' | 'Returned';
export type SaleStatus = 'Draft' | 'Completed' | 'Voided' | 'Refunded';
export type ReturnStatus = 'Requested' | 'Approved' | 'Rejected' | 'Inspecting' | 'Restocked' | 'Refunded';
export type PaymentMethod = 'Cash' | 'UPI' | 'Card' | 'Bank Transfer' | 'COD' | 'Demo Gateway';

export interface ProductImage { id: string; url: string; alt: string; isPrimary: boolean; }
export interface ProductVariant { id: string; name: string; value: string; stock: number; priceAdjustment: number; }
export interface Category { id: string; name: string; slug: string; description: string; active: boolean; }
export interface Collection { id: string; name: string; description: string; image: string; active: boolean; featured: boolean; }
export interface CustomerAddress { id: string; label: string; recipient: string; phone: string; line1: string; line2: string; city: string; state: string; postalCode: string; country: string; isDefault: boolean; }
export interface CustomerProfile extends Customer { addresses: CustomerAddress[]; loyaltyPoints: number; birthday?: string; anniversary?: string; notes: string; }
export interface Supplier { id: string; name: string; companyName: string; contactPerson: string; phone: string; email: string; address: string; gstin: string; supplierType: 'Gold' | 'Silver' | 'Diamond' | 'General'; openingBalance: number; currentBalance: number; status: EntityStatus; }
export interface Employee { id: string; name: string; email: string; phone: string; address: string; joiningDate: string; department: string; designation: string; salary: number; status: EntityStatus; }
export interface Payment { id: string; referenceId: string; direction: 'In' | 'Out'; method: PaymentMethod; amount: number; date: string; status: 'Completed' | 'Pending' | 'Failed' | 'Refunded'; note: string; }
export interface PurchaseItem { productId: string; nameSnapshot: string; quantity: number; grossWeight: number; netWeight: number; stoneWeight: number; purity: string; rate: number; makingCharges: number; gst: number; lineTotal: number; }
export interface Purchase { id: string; supplierId: string; supplierNameSnapshot: string; invoiceNumber: string; date: string; status: PurchaseStatus; items: PurchaseItem[]; subtotal: number; gst: number; total: number; paid: number; balance: number; }
export interface SaleItem { productId: string; nameSnapshot: string; skuSnapshot: string; quantity: number; unitPrice: number; discount: number; tax: number; total: number; pricingSnapshot: PricingSnapshot; }
export interface PricingSnapshot { metalRate: number; metalValue: number; makingCharges: number; wastageCharges: number; stoneValue: number; otherCharges: number; subtotal: number; gstRate: number; gst: number; discount: number; finalPrice: number; capturedAt: string; }
export interface Sale { id: string; invoiceNumber: string; customerId?: string; customerName: string; date: string; status: SaleStatus; items: SaleItem[]; subtotal: number; discount: number; tax: number; total: number; payments: Payment[]; }
export interface InventoryBalance { productId: string; warehouseId: string; rack: string; openingQuantity: number; availableQuantity: number; reservedQuantity: number; soldQuantity: number; grossWeight: number; netWeight: number; stoneWeight: number; }
export interface StockLedgerEntry extends StockMovement { warehouseId: string; referenceType: 'Opening' | 'Purchase' | 'Sale' | 'Order' | 'Transfer' | 'Adjustment' | 'Return'; referenceId?: string; balanceAfter: number; }
export interface StockTransfer { id: string; productId: string; fromWarehouseId: string; toWarehouseId: string; quantity: number; date: string; status: 'Draft' | 'In Transit' | 'Completed' | 'Cancelled'; }
export interface Offer { id: string; name: string; type: 'Percentage' | 'Fixed' | 'Making Charge' | 'BOGO'; value: number; startDate: string; endDate: string; productIds: string[]; categoryIds: string[]; active: boolean; terms: string; }
export interface CouponRule extends Coupon { maximumDiscount?: number; usageLimit?: number; perCustomerLimit?: number; startDate?: string; endDate?: string; productIds?: string[]; categoryIds?: string[]; firstOrderOnly?: boolean; }
export interface CartItem extends Product { quantity: number; selectedSize?: string; variantId?: string; savedForLater?: boolean; }
export interface CartModel { items: CartItem[]; couponCode?: string; updatedAt: string; }
export interface WishlistModel { productIds: string[]; updatedAt: string; }
export interface Expense { id: string; category: 'Rent' | 'Electricity' | 'Salary' | 'Transport' | 'Marketing' | 'Packaging' | 'Maintenance' | 'Bank Charges' | 'Other'; description: string; amount: number; date: string; paymentMethod: PaymentMethod; reference?: string; }
export interface Attendance { id: string; employeeId: string; date: string; checkIn?: string; checkOut?: string; status: 'Present' | 'Absent' | 'Half Day' | 'Leave'; shiftId?: string; }
export interface LeaveRequest { id: string; employeeId: string; startDate: string; endDate: string; type: string; reason: string; status: 'Pending' | 'Approved' | 'Rejected'; }
export interface Payroll { id: string; employeeId: string; period: string; basicSalary: number; allowances: number; deductions: number; netPay: number; status: 'Draft' | 'Approved' | 'Paid'; paidAt?: string; }
export interface MetalRate { id: string; metal: 'Gold' | 'Silver' | 'Platinum'; purity: string; ratePerGram: number; effectiveAt: string; updatedBy: string; }
export interface Hallmark { id: string; productId: string; huid: string; hallmarkNumber: string; purity: string; certificationDate: string; certificateNumber: string; certificateImage?: string; verificationStatus: 'Pending' | 'Verified' | 'Rejected'; }
export interface CustomDesignRequest { id: string; customerName: string; phone: string; email: string; jewelleryType: string; metal: string; purity: string; approximateWeight: number; stoneType: string; budget: number; description: string; imageDataUrl?: string; expectedDeliveryDate?: string; status: 'New' | 'Contacted' | 'Quoted' | 'In Progress' | 'Completed' | 'Declined'; createdAt: string; }
export interface DemoNotification { id: string; title: string; message: string; createdAt: string; read: boolean; category: 'Order' | 'Inventory' | 'Finance' | 'System'; }
export interface CompanySettings { companyName: string; logoUrl: string; phone: string; email: string; address: string; currency: 'INR'; gstRate: number; shippingCharge: number; freeShippingThreshold: number; returnWindowDays: number; }
export interface AuditLog { id: string; actorRole: DemoRole; action: string; entityType: string; entityId: string; createdAt: string; summary: string; }
export interface DemoDataState { products: Product[]; customers: Customer[]; orders: Order[]; coupons: Coupon[]; movements: StockMovement[]; goldRate: number; silverRate: number; authenticated: boolean; role: DemoRole; wishlist: string[]; cart: { productId: string; quantity: number }[]; categories: Category[]; collections: Collection[]; suppliers: Supplier[]; employees: Employee[]; purchases: Purchase[]; sales: Sale[]; expenses: Expense[]; attendance: Attendance[]; payroll: Payroll[]; rates: MetalRate[]; hallmarks: Hallmark[]; customRequests: CustomDesignRequest[]; notifications: DemoNotification[]; settings: CompanySettings; stockTransfers: StockTransfer[]; returns: ReturnRequest[]; payments: Payment[]; auditLogs: AuditLog[]; }
export interface ReturnRequest { id: string; orderId: string; customerId: string; productId: string; quantity: number; reason: string; status: ReturnStatus; inspectionNotes?: string; refundAmount?: number; exchangeProductId?: string; createdAt: string; }
