import { Injectable } from '@angular/core';
import {CartItem} from '../models/cart-item.model';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {Cart} from '../models/cart.model';
import {CartPayload} from '../models/cart-payload.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: CartItem[] = [];
  private baseUrl = 'http://localhost:8080/api/cart';
  private isCartOpen = false;
  constructor(private http: HttpClient) {}

  addToCart(product: any) {
    product.imageUrl = product.imageUrl.replace(/'+$/, '');
    const existing = this.items.find(i => i.product.productId === product.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ product, quantity: 1 });
    }
  }

  removeFromCart(productId: number) {
    this.items = this.items.filter(i => i.product.productId !== productId);
  }

  updateQuantity(productId: number, delta: number) {
    const item = this.items.find(i => i.product.productId === productId);
    if (item) {
      item.quantity = Math.max(1, item.quantity + delta);
    }
  }

  getItems(): CartItem[] {
    return this.items;
  }

  getTotal(): number {
    return this.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  }

  saveCart(userId: number): Observable<any> {
    const payload: CartPayload = {
      userId,
      items: this.items.map(i => ({
        productId: i.product.productId,
        quantity: i.quantity
      }))
    };
    return this.http.post(this.baseUrl, payload);
  }
  toggleCart() {
    this.isCartOpen = !this.isCartOpen;
  }

  closeCart() {
    this.isCartOpen = false;
  }

  isOpen(): boolean {
    return this.isCartOpen;
  }
}

