import { Component, Input, Output, EventEmitter } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterLink, CommonModule],
  template: `
    <div class="product-card" [class.out-of-stock]="product.stock === 0">
      <div class="card-image" [routerLink]="['/products', product.id]">
        <img [src]="product.imageUrl || fallbackImage" [alt]="product.name" loading="lazy">
        <div class="card-overlay">
          <button class="quick-view-btn" (click)="$event.stopPropagation()">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            Quick view
          </button>
        </div>
        <div class="card-badges">
          @if (product.stock < 5 && product.stock > 0) {
            <span class="badge-low">Last units</span>
          }
          @if (product.stock === 0) {
            <span class="badge-out">Sold out</span>
          }
        </div>
        <button class="wishlist-btn" (click)="$event.stopPropagation(); toggleWishlist()">
          <svg width="16" height="16" [attr.fill]="wishlisted ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
      </div>

      <div class="card-body">
        <span class="card-category">{{ product.category?.name }}</span>
        <h3 class="card-title" [routerLink]="['/products', product.id]">{{ product.name }}</h3>
        <p class="card-description">{{ product.description }}</p>

        <div class="card-footer">
          <div class="price-group">
            <span class="price">{{ product.price | currency:'BRL':'symbol':'1.2-2' }}</span>
            <span class="price-installments">or 12x interest-free</span>
          </div>
          <button
            class="add-btn"
            [disabled]="product.stock === 0"
            (click)="addToCart.emit(product)">
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .product-card {
      background: #13131a;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 16px;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      cursor: pointer;

      &:hover {
        border-color: rgba(108, 71, 255, 0.25);
        transform: translateY(-4px);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.4), 0 0 0 1px rgba(108, 71, 255, 0.1);

        .card-overlay { opacity: 1; }
        .card-image img { transform: scale(1.06); }
        .wishlist-btn { opacity: 1; transform: translateY(0); }
      }

      &.out-of-stock { opacity: 0.6; }
    }

    .card-image {
      position: relative;
      aspect-ratio: 4/3;
      overflow: hidden;
      background: #1c1c26;

      img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.5s ease;
      }
    }

    .card-overlay {
      position: absolute;
      inset: 0;
      background: rgba(0, 0, 0, 0.5);
      backdrop-filter: blur(2px);
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s;
    }

    .quick-view-btn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      background: rgba(255, 255, 255, 0.15);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: white;
      border-radius: 8px;
      font-size: 13px;
      font-weight: 600;
      backdrop-filter: blur(10px);
      cursor: pointer;
      transition: all 0.2s;

      &:hover {
        background: rgba(255, 255, 255, 0.25);
      }
    }

    .card-badges {
      position: absolute;
      top: 12px;
      left: 12px;
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .badge-low, .badge-out {
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 10px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .badge-low {
      background: rgba(255, 209, 102, 0.15);
      color: #ffd166;
      border: 1px solid rgba(255, 209, 102, 0.3);
    }

    .badge-out {
      background: rgba(255, 107, 107, 0.15);
      color: #ff6b6b;
      border: 1px solid rgba(255, 107, 107, 0.3);
    }

    .wishlist-btn {
      position: absolute;
      top: 12px;
      right: 12px;
      width: 32px;
      height: 32px;
      background: rgba(10, 10, 15, 0.7);
      border: 1px solid rgba(255, 255, 255, 0.12);
      border-radius: 8px;
      color: #9898b8;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transform: translateY(-4px);
      transition: all 0.2s;
      backdrop-filter: blur(8px);

      &:hover { color: #ff6b6b; border-color: rgba(255, 107, 107, 0.4); }
    }

    .card-body {
      padding: 16px;
    }

    .card-category {
      font-size: 11px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1px;
      color: #6c47ff;
      display: block;
      margin-bottom: 6px;
    }

    .card-title {
      font-size: 15px;
      font-weight: 600;
      color: #f0f0ff;
      line-height: 1.4;
      margin-bottom: 6px;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
    }

    .card-description {
      font-size: 13px;
      color: #5a5a7a;
      line-height: 1.5;
      display: -webkit-box;
      -webkit-line-clamp: 2;
      -webkit-box-orient: vertical;
      overflow: hidden;
      margin-bottom: 16px;
    }

    .card-footer {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
    }

    .price-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .price {
      font-size: 18px;
      font-weight: 700;
      color: #f0f0ff;
      letter-spacing: -0.5px;
    }

    .price-installments {
      font-size: 11px;
      color: #5a5a7a;
    }

    .add-btn {
      width: 36px;
      height: 36px;
      border-radius: 10px;
      background: linear-gradient(135deg, #6c47ff, #8b6bff);
      color: white;
      border: none;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s;
      box-shadow: 0 4px 12px rgba(108, 71, 255, 0.35);

      &:hover {
        transform: scale(1.1);
        box-shadow: 0 6px 18px rgba(108, 71, 255, 0.5);
      }

      &:disabled {
        background: #2a2a38;
        box-shadow: none;
        cursor: not-allowed;
        transform: none;
      }
    }
  `]
})
export class ProductCardComponent {
  @Input({ required: true }) product!: Product;
  @Output() addToCart = new EventEmitter<Product>();

  wishlisted = false;
  fallbackImage = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&q=80';

  toggleWishlist(): void {
    this.wishlisted = !this.wishlisted;
  }
}
