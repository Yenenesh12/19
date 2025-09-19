// src/app/core/services/cart.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private cart: any[] = [];

  addProduct(product: any) {
    const existing = this.cart.find(p => p.id === product.id);
    if (existing) {
      existing.quantity += 1;
      existing.total = existing.quantity * existing.price;
    } else {
      this.cart.push({ ...product, quantity: 1, total: product.price });
    }
  }

  getCart() {
    return this.cart;
  }

  clearCart() {
    this.cart = [];
  }

  removeProduct(productId: number) {
    this.cart = this.cart.filter(p => p.id !== productId);
  }

  updateQuantity(productId: number, quantity: number) {
    const product = this.cart.find(p => p.id === productId);
    if (product) {
      product.quantity = quantity < 1 ? 1 : quantity;
      product.total = product.quantity * product.price;
    }
  }

  getTotalAmount() {
    return this.cart.reduce((sum, p) => sum + p.total, 0);
  }
}
