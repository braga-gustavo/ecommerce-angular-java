import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="detail-page">
      @if (loading) {
        <div class="skeleton-layout">
          <div class="sk-img skeleton"></div>
          <div class="sk-info">
            @for (w of [60, 100, 40, 90, 100]; track w) {
              <div class="skeleton" [style.width.%]="w" style="height: 16px; border-radius: 6px;"></div>
            }
          </div>
        </div>
      } @else if (product) {
        <div class="breadcrumb">
          <a routerLink="/">Home</a>
          <span>/</span>
          <a routerLink="/products">Products</a>
          <span>/</span>
          <span>{{ product.name }}</span>
        </div>

        <div class="layout">
          <div class="image-section">
            <div class="main-image">
              <img [src]="product.imageUrl || fallback" [alt]="product.name">
              @if (product.stock === 0) {
                <div class="out-badge">Sold out</div>
              }
            </div>
            <div class="thumb-grid">
              @for (n of [1,2,3,4]; track n) {
                <div class="thumb" [class.active]="n === 1">
                  <img [src]="product.imageUrl || fallback" [alt]="product.name">
                </div>
              }
            </div>
          </div>

          <div class="info">
            <span class="category">{{ product.category.name }}</span>
            <h1 class="name">{{ product.name }}</h1>

            <div class="rating-row">
              <span class="stars">★★★★★</span>
              <span class="review-count">4.8 (2.3k reviews)</span>
            </div>

            <div class="price-section">
              <div class="price">{{ product.price | currency:'BRL':'symbol':'1.2-2' }}</div>
              <div class="installment">
                or 12x of {{ (product.price / 12) | currency:'USD':'symbol':'1.2-2' }} interest-free
              </div>
            </div>

            <p class="description">{{ product.description }}</p>

            <div class="stock-info">
              <div class="stock-dot" [class.in-stock]="product.stock > 0" [class.out-stock]="product.stock === 0"></div>
              <span>{{ product.stock > 0 ? product.stock + ' in stock' : 'Out of stock' }}</span>
            </div>

            <div class="actions">
              <div class="qty-control">
                <button (click)="decreaseQty()">−</button>
                <span>{{ qty }}</span>
                <button (click)="increaseQty()">+</button>
              </div>
              <button
                class="add-btn"
                [class.added]="added"
                [disabled]="product.stock === 0"
                (click)="handleAdd()">
                {{ added ? '✓ Added!' : 'Add to cart' }}
              </button>
              <button class="buy-now-btn">Buy now</button>
            </div>

            <div class="guarantees">
              @for (g of guarantees; track g.icon) {
                <div class="guarantee">
                  <span>{{ g.icon }}</span>
                  <p>{{ g.label }}</p>
                </div>
              }
            </div>
          </div>
        </div>
      } @else {
        <div class="not-found">
          <span>😕</span>
          <h2>Product not found</h2>
          <a routerLink="/products">← Back to products</a>
        </div>
      }
    </div>
  `,
  styles: [`
    .detail-page { max-width: 1280px; margin: 0 auto; padding: 32px 24px 80px; }

    .breadcrumb { display: flex; align-items: center; gap: 8px; font-size: 13px; color: #5a5a7a; margin-bottom: 36px; }
    .breadcrumb a { color: #5a5a7a; text-decoration: none; transition: color 0.2s; }
    .breadcrumb a:hover { color: #f0f0ff; }
    .breadcrumb span:last-child { color: #9898b8; }

    .layout { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; align-items: start; }

    .image-section { display: flex; flex-direction: column; gap: 12px; }

    .main-image { position: relative; aspect-ratio: 1; border-radius: 20px; overflow: hidden; background: #1c1c26; border: 1px solid rgba(255,255,255,0.06); }
    .main-image img { width: 100%; height: 100%; object-fit: cover; }

    .out-badge { position: absolute; top: 16px; left: 16px; background: rgba(255,107,107,0.15); border: 1px solid rgba(255,107,107,0.3); color: #ff6b6b; padding: 6px 14px; border-radius: 20px; font-size: 12px; font-weight: 700; }

    .thumb-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
    .thumb { aspect-ratio: 1; border-radius: 10px; overflow: hidden; background: #1c1c26; border: 1px solid rgba(255,255,255,0.06); cursor: pointer; opacity: 0.6; transition: all 0.2s; }
    .thumb:hover, .thumb.active { opacity: 1; border-color: #6c47ff; }
    .thumb img { width: 100%; height: 100%; object-fit: cover; }

    .category { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #6c47ff; display: block; margin-bottom: 10px; }

    .name { font-family: 'Playfair Display', serif; font-size: clamp(24px, 3vw, 38px); font-weight: 700; color: #f0f0ff; line-height: 1.15; letter-spacing: -0.5px; margin-bottom: 16px; }

    .rating-row { display: flex; align-items: center; gap: 10px; margin-bottom: 24px; }
    .stars { color: #ffd166; font-size: 20px; letter-spacing: 2px; }
    .review-count { font-size: 13px; color: #5a5a7a; }

    .price-section { margin-bottom: 20px; }
    .price { font-size: 40px; font-weight: 800; color: #f0f0ff; letter-spacing: -1px; margin-bottom: 4px; }
    .installment { font-size: 14px; color: #5a5a7a; }

    .description { font-size: 15px; color: #9898b8; line-height: 1.7; margin-bottom: 20px; }

    .stock-info { display: flex; align-items: center; gap: 8px; margin-bottom: 28px; }
    .stock-dot { width: 10px; height: 10px; border-radius: 50%; }
    .in-stock { background: #06d6a0; box-shadow: 0 0 8px rgba(6,214,160,0.5); }
    .out-stock { background: #ff6b6b; }
    .stock-info span { font-size: 13px; color: #9898b8; }

    .actions { display: flex; gap: 12px; margin-bottom: 28px; flex-wrap: wrap; }

    .qty-control { display: flex; align-items: center; background: #1c1c26; border: 1px solid rgba(255,255,255,0.08); border-radius: 10px; overflow: hidden; flex-shrink: 0; }
    .qty-control button { width: 40px; height: 48px; background: none; border: none; color: #9898b8; font-size: 20px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.15s; }
    .qty-control button:hover { background: rgba(108,71,255,0.15); color: #8b6bff; }
    .qty-control span { width: 44px; text-align: center; font-size: 16px; font-weight: 700; color: #f0f0ff; }

    .add-btn { flex: 1; padding: 12px 24px; background: linear-gradient(135deg, #6c47ff, #8b6bff); color: white; border: none; border-radius: 10px; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.2s; box-shadow: 0 6px 20px rgba(108,71,255,0.35); min-width: 180px; }
    .add-btn:hover:not(:disabled) { transform: translateY(-2px); box-shadow: 0 10px 28px rgba(108,71,255,0.5); }
    .add-btn:disabled { background: #2a2a38; box-shadow: none; cursor: not-allowed; }
    .add-btn.added { background: linear-gradient(135deg, #06d6a0, #04b882); }

    .buy-now-btn { padding: 12px 24px; background: transparent; color: #6c47ff; border: 1px solid rgba(108,71,255,0.3); border-radius: 10px; font-size: 15px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
    .buy-now-btn:hover { background: rgba(108,71,255,0.08); }

    .guarantees { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
    .guarantee { display: flex; flex-direction: column; align-items: center; gap: 6px; padding: 14px; background: #13131a; border: 1px solid rgba(255,255,255,0.06); border-radius: 10px; text-align: center; }
    .guarantee span { font-size: 22px; }
    .guarantee p { font-size: 11px; color: #5a5a7a; line-height: 1.4; }

    .skeleton-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 64px; }
    .sk-img { aspect-ratio: 1; border-radius: 20px; }
    .sk-info { display: flex; flex-direction: column; gap: 14px; padding-top: 20px; }
    .skeleton { background: linear-gradient(90deg, #13131a 25%, #1c1c26 50%, #13131a 75%); background-size: 200% 100%; animation: shimmer 1.5s infinite; }
    @keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }

    .not-found { display: flex; flex-direction: column; align-items: center; padding: 100px 24px; gap: 16px; text-align: center; }
    .not-found span { font-size: 64px; }
    .not-found h2 { font-size: 24px; font-weight: 600; color: #f0f0ff; }
    .not-found a { color: #6c47ff; text-decoration: none; }

    @media (max-width: 1024px) { .layout { grid-template-columns: 1fr; } }
  `]
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product: Product | null = null;
  loading = true;
  qty = 1;
  added = false;
  fallback = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80';

  guarantees = [
    { icon: '🚚', label: 'Delivery in 24-48h' },
    { icon: '↩️', label: '30-day free returns' },
    { icon: '🔒', label: 'Secure checkout' },
  ];

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(id).subscribe({
      next: (p) => { this.product = p; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  increaseQty(): void {
    if (this.product && this.qty < this.product.stock) this.qty++;
  }

  decreaseQty(): void {
    if (this.qty > 1) this.qty--;
  }

  handleAdd(): void {
    if (!this.product) return;
    this.cartService.addToCart(this.product, this.qty);
    this.added = true;
    setTimeout(() => { this.added = false; }, 2000);
  }
}
