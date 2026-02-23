import { Injectable, signal, computed } from '@angular/core';
import { Product, CartItem } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items = signal<CartItem[]>([]);

  readonly cartItems = this.items.asReadonly();
  readonly itemCount = computed(() => this.items().reduce((acc, i) => acc + i.quantity, 0));
  readonly total = computed(() =>
    this.items().reduce((acc, i) => acc + i.product.price * i.quantity, 0)
  );

  addToCart(product: Product, quantity = 1): void {
    const existing = this.items().find(i => i.product.id === product.id);
    if (existing) {
      this.items.update(items =>
        items.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + quantity } : i)
      );
    } else {
      this.items.update(items => [...items, { product, quantity }]);
    }
  }

  removeFromCart(productId: number): void {
    this.items.update(items => items.filter(i => i.product.id !== productId));
  }

  updateQuantity(productId: number, quantity: number): void {
    if (quantity <= 0) {
      this.removeFromCart(productId);
      return;
    }
    this.items.update(items =>
      items.map(i => i.product.id === productId ? { ...i, quantity } : i)
    );
  }

  clearCart(): void {
    this.items.set([]);
  }
}
