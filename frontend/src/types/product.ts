export interface Product {
  id: string;
  sku: string;
  barcode: string;
  category_id: string;
  supplier_id: string;
  name: string;
  description: string;
  cost_price: number;
  selling_price: number;
  reorder_level: number;
  unit: string;
  image_url: string;
  status: boolean;
  created_at: string;
  updated_at: string;
  category?: Category;
  supplier?: Supplier;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  status: boolean;
}

export interface Supplier {
  id: string;
  supplier_code: string;
  company_name: string;
  contact_person: string;
  phone: string;
  email: string;
  address: string;
}