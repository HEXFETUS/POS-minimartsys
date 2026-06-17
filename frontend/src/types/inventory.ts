export interface Inventory {
  id: string;
  product_id: string;
  quantity: number;
  reserved_qty: number;
  product?: import("./product.ts").Product;
}

export interface StockMovement {
  id: string;
  product_id: string;
  movement_type: "in" | "out" | "adjustment" | "transfer";
  quantity: number;
  reference_no: string;
  remarks: string;
  created_by: string;
  created_at: string;
  product?: import("./product.ts").Product;
}