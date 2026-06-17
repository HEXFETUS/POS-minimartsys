export interface Sale {
  id: string;
  invoice_no: string;
  cashier_id: string;
  customer_id: string;
  subtotal: number;
  discount: number;
  tax: number;
  total: number;
  payment_method: string;
  amount_paid: number;
  change_amount: number;
  sale_date: string;
  items?: SaleItem[];
  customer?: import("./customer").Customer;
}

export interface SaleItem {
  id: string;
  sale_id: string;
  product_id: string;
  qty: number;
  price: number;
  subtotal: number;
  product?: import("./product").Product;
}

export interface Return {
  id: string;
  sale_id: string;
  product_id: string;
  qty: number;
  reason: string;
  status: string;
  sale?: Sale;
  product?: import("./product").Product;
}