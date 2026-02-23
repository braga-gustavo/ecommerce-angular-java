import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  template: `
    <div class="cart-page">
      <div class="cart-header">
        <p class="page-eyebrow">Your bag</p>
        <h1 class="page-title">Cart <span>({{ cart.itemCount() }})</span></h1>
      </div>

      @if (cart.cartItems().length === 0) {
        <div class="empty-cart">
          <div class="empty-icon">🛍️</div>
          <h2>Your cart is empty</h2>
          <p>Explore our products and find something you'll love</p>
          <a routerLink="/products" class="btn-shop">Browse products</a>
        </div>
      } @else {
        <div class="cart-layout">
          <div class="cart-items">
            @for (item of cart.cartItems(); track item.product.id) {
              <div class="cart-item">
                <div class="item-image">
                  <img [src]="item.product.imageUrl || fallback" [alt]="item.product.name">
                </div>
                <div class="item-details">
                  <span class="item-category">{{ item.product.category?.name }}</span>
                  <h3 class="item-name">{{ item.product.name }}</h3>
                  <p class="item-desc">{{ item.product.description }}</p>
                </div>
                <div class="item-controls">
                  <div class="qty-control">
                    <button (click)="cart.updateQuantity(item.product.id, item.quantity - 1)">−</button>
                    <span>{{ item.quantity }}</span>
                    <button (click)="cart.updateQuantity(item.product.id, item.quantity + 1)">+</button>
                  </div>
                  <div class="item-price">
                    {{ (item.product.price * item.quantity) | currency:'BRL':'symbol':'1.2-2' }}
                  </div>
                  <button class="remove-btn" (click)="cart.removeFromCart(item.product.id)">
                    <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                      <polyline points="3 6 5 6 21 6"/>
                      <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>
                      <path d="M10 11v6M14 11v6"/>
                    </svg>
                  </button>
                </div>
              </div>
            }
          </div>

          <aside class="cart-summary">
            <div class="summary-card">
              <h3>Order summary</h3>

              <div class="summary-lines">
                <div class="summary-line">
                  <span>Subtotal ({{ cart.itemCount() }} items)</span>
                  <span>{{ cart.total() | currency:'USD':'symbol':'1.2-2' }}</span>
                </div>
                <div class="summary-line">
                  <span>Shipping</span>
                  <span class="free-shipping">Free</span>
                </div>
                @if (discount > 0) {
                  <div class="summary-line discount">
                    <span>Discount</span>
                    <span>- {{ discount | currency:'USD':'symbol':'1.2-2' }}</span>
                  </div>
                }
              </div>

              <div class="coupon-input">
                <input type="text" placeholder="Discount coupon" [(ngModel)]="couponCode">
                <button (click)="applyCoupon()">Apply</button>
              </div>

              <div class="summary-total">
                <span>Total</span>
                <div>
                  <span class="total-price">{{ (cart.total() - discount) | currency:'USD':'symbol':'1.2-2' }}</span>
                  <span class="total-installments">or up to 12x interest-free</span>
                </div>
              </div>

              <button class="checkout-btn" (click)="checkout()">
                Checkout
                <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>

              <div class="security-badges">
                <span>🔒 Secure checkout</span>
                <span>🚚 Guaranteed delivery</span>
              </div>
            </div>
          </aside>
        </div>
      }
    </div>
  `,
  styles: [`
    .cart-page {
      max-width: 1280px;
      margin: 0 auto;
      padding: 48px 24px 80px;
    }

    .cart-header {
      margin-bottom: 40px;
    }

    .page-eyebrow {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #6c47ff;
      margin-bottom: 8px;
    }

    .page-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(28px, 4vw, 48px);
      font-weight: 700;
      color: #f0f0ff;
      letter-spacing: -1px;

      span { color: #5a5a7a; font-size: 0.6em; }
    }

    .empty-cart {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 100px 40px;
      text-align: center;
      gap: 16px;

      .empty-icon { font-size: 64px; animation: float 3s ease-in-out infinite; }
      h2 { font-size: 24px; font-weight: 700; color: #f0f0ff; }
      p { font-size: 15px; color: #5a5a7a; }
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-8px); }
    }

    .btn-shop {
      display: inline-flex;
      padding: 14px 32px;
      background: linear-gradient(135deg, #6c47ff, #8b6bff);
      color: white;
      border-radius: 12px;
      font-weight: 600;
      text-decoration: none;
      margin-top: 8px;
      transition: all 0.2s;
      box-shadow: 0 8px 24px rgba(108, 71, 255, 0.35);

      &:hover { transform: translateY(-2px); }
    }

    .cart-layout {
      display: grid;
      grid-template-columns: 1fr 380px;
      gap: 32px;
      align-items: start;
    }

    .cart-items {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .cart-item {
      display: flex;
      gap: 20px;
      background: #13131a;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 16px;
      padding: 20px;
      transition: all 0.2s;
      align-items: center;

      &:hover { border-color: rgba(108, 71, 255, 0.2); }
    }

    .item-image {
      width: 100px;
      height: 100px;
      border-radius: 12px;
      overflow: hidden;
      flex-shrink: 0;
      background: #1c1c26;

      img { width: 100%; height: 100%; object-fit: cover; }
    }

    .item-details {
      flex: 1;
      min-width: 0;
    }

    .item-category {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #6c47ff;
      display: block;
      margin-bottom: 4px;
    }

    .item-name {
      font-size: 16px;
      font-weight: 600;
      color: #f0f0ff;
      margin-bottom: 4px;
    }

    .item-desc {
      font-size: 13px;
      color: #5a5a7a;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .item-controls {
      display: flex;
      align-items: center;
      gap: 20px;
      flex-shrink: 0;
    }

    .qty-control {
      display: flex;
      align-items: center;
      gap: 0;
      background: #1c1c26;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      overflow: hidden;

      button {
        width: 36px;
        height: 36px;
        background: none;
        color: #9898b8;
        border: none;
        font-size: 18px;
        cursor: pointer;
        transition: all 0.15s;
        display: flex;
        align-items: center;
        justify-content: center;

        &:hover { background: rgba(108, 71, 255, 0.15); color: #8b6bff; }
      }

      span {
        width: 36px;
        text-align: center;
        font-size: 14px;
        font-weight: 600;
        color: #f0f0ff;
      }
    }

    .item-price {
      font-size: 18px;
      font-weight: 700;
      color: #f0f0ff;
      min-width: 100px;
      text-align: right;
    }

    .remove-btn {
      width: 36px;
      height: 36px;
      background: rgba(255, 107, 107, 0.08);
      border: 1px solid rgba(255, 107, 107, 0.15);
      color: #ff6b6b;
      border-radius: 8px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;

      &:hover { background: rgba(255, 107, 107, 0.15); transform: scale(1.05); }
    }

    .summary-card {
      background: #13131a;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 20px;
      padding: 28px;

      h3 {
        font-size: 18px;
        font-weight: 700;
        color: #f0f0ff;
        margin-bottom: 24px;
      }
    }

    .summary-lines {
      display: flex;
      flex-direction: column;
      gap: 12px;
      margin-bottom: 20px;
      padding-bottom: 20px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }

    .summary-line {
      display: flex;
      justify-content: space-between;
      font-size: 14px;
      color: #9898b8;

      &.discount { color: #06d6a0; }
    }

    .free-shipping { color: #06d6a0; font-weight: 600; }

    .coupon-input {
      display: flex;
      gap: 8px;
      margin-bottom: 20px;

      input {
        flex: 1;
        padding: 10px 14px;
        background: #1c1c26;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 8px;
        color: #f0f0ff;
        font-size: 13px;

        &::placeholder { color: #5a5a7a; }
        &:focus { outline: none; border-color: rgba(108, 71, 255, 0.4); }
      }

      button {
        padding: 10px 16px;
        background: rgba(108, 71, 255, 0.15);
        border: 1px solid rgba(108, 71, 255, 0.3);
        color: #8b6bff;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 600;
        cursor: pointer;
        transition: all 0.2s;
        white-space: nowrap;

        &:hover { background: rgba(108, 71, 255, 0.25); }
      }
    }

    .summary-total {
      display: flex;
      justify-content: space-between;
      align-items: flex-end;
      margin-bottom: 24px;
      padding-top: 20px;
      border-top: 1px solid rgba(255, 255, 255, 0.06);

      > span {
        font-size: 16px;
        font-weight: 700;
        color: #f0f0ff;
      }

      div { text-align: right; }
    }

    .total-price {
      display: block;
      font-size: 28px;
      font-weight: 800;
      color: #f0f0ff;
      letter-spacing: -1px;
    }

    .total-installments {
      font-size: 12px;
      color: #5a5a7a;
    }

    .checkout-btn {
      width: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      padding: 16px;
      background: linear-gradient(135deg, #6c47ff, #8b6bff);
      color: white;
      border: none;
      border-radius: 12px;
      font-size: 16px;
      font-weight: 700;
      cursor: pointer;
      transition: all 0.2s;
      box-shadow: 0 8px 24px rgba(108, 71, 255, 0.35);
      margin-bottom: 16px;

      &:hover { transform: translateY(-2px); box-shadow: 0 12px 32px rgba(108, 71, 255, 0.5); }
    }

    .security-badges {
      display: flex;
      justify-content: center;
      gap: 20px;
      font-size: 12px;
      color: #5a5a7a;
    }

    @media (max-width: 1024px) {
      .cart-layout { grid-template-columns: 1fr; }
    }

    @media (max-width: 640px) {
      .cart-item { flex-direction: column; }
      .item-controls { width: 100%; justify-content: space-between; }
    }
  `]
})
export class CartComponent {
  cart = inject(CartService);
  couponCode = '';
  discount = 0;
  fallback = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80';

  applyCoupon(): void {
    if (this.couponCode.toLowerCase() === 'luxe10') {
      this.discount = this.cart.total() * 0.10;
    }
  }

  checkout(): void {
    alert('Order placed successfully! 🎉');
    this.cart.clearCart();
  }
}
