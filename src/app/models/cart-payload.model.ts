export interface CartPayloadItem {
  productId: number;
  quantity: number;
}

export interface CartPayload {
  userId: number;
  items: CartPayloadItem[];
}
