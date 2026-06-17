export interface PurchaseOrder {
  id: string;
  po_number: string;
  supplier_id: string;
  order_date: string;
  expected_date: string;
  status: string;
  total_amount: number;
  supplier?: import("./product.ts").Supplier;
  items?: PurchaseOrderItem[];
}

export interface PurchaseOrderItem {
  id: string;
  purchase_order_id: string;
  product_id: string;
  qty: number;
  cost: number;
  subtotal: number;
  product?: import("./product.ts").Product;
}