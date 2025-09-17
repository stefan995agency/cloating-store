export interface Product {
  productId: number;
  name: string;
  description: string;
  price: number;
  size: string;
  stock: number;
  imageUrl: string;
  userId: number;
  categoryNames?: string[];
}
