import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, ProductCardComponent],
  template: `
    <section class="hero">
      <div class="hero-bg">
        <div class="hero-blob blob-1"></div>
        <div class="hero-blob blob-2"></div>
        <div class="hero-blob blob-3"></div>
      </div>
      <div class="hero-content">
        <div class="hero-badge">
          <span class="dot"></span>
          New 2024 collection available
        </div>
        <h1 class="hero-title">
          Fashion that defines<br>
          <span>who you are</span>
        </h1>
        <p class="hero-subtitle">
          Exclusive curation of premium products. From streetwear to luxury,
          find your style in one place.
        </p>
        <div class="hero-actions">
          <a routerLink="/products" class="btn-hero-primary">
            Explore collection
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
          <a routerLink="/products" class="btn-hero-secondary">See deals</a>
        </div>
        <div class="hero-stats">
          <div class="stat">
            <span class="stat-value">50k+</span>
            <span class="stat-label">Customers</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-value">5k+</span>
            <span class="stat-label">Products</span>
          </div>
          <div class="stat-divider"></div>
          <div class="stat">
            <span class="stat-value">4.9★</span>
            <span class="stat-label">Rating</span>
          </div>
        </div>
      </div>
      <div class="hero-visual">
        <div class="hero-card floating">
          <div class="hero-card-inner">
            <div class="product-preview">
              <div class="preview-img"></div>
              <div class="preview-info">
                <span>Urban Flow Sneaker</span>
                <strong>$299.90</strong>
              </div>
              <div class="preview-badge">🔥 Popular</div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="categories-section">
      <div class="container">
        <div class="categories-grid">
          @for (cat of categories; track cat.label) {
            <div class="category-chip" [style.background]="cat.bg">
              <span class="cat-icon">{{ cat.icon }}</span>
              <span class="cat-label">{{ cat.label }}</span>
            </div>
          }
        </div>
      </div>
    </section>

    <section class="featured-section">
      <div class="container">
        <div class="section-header">
          <div>
            <p class="section-eyebrow">Special curation</p>
            <h2 class="section-title">Featured <span>products</span></h2>
          </div>
          <a routerLink="/products" class="see-all-btn">
            See all
            <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </a>
        </div>

        @if (loading) {
          <div class="products-grid">
            @for (s of skeletons; track s) {
              <div class="skeleton-card">
                <div class="sk-image skeleton"></div>
                <div class="sk-body">
                  <div class="sk-line skeleton" style="width: 60%; height: 12px;"></div>
                  <div class="sk-line skeleton" style="width: 90%; height: 18px; margin-top: 8px;"></div>
                  <div class="sk-line skeleton" style="width: 40%; height: 14px; margin-top: 6px;"></div>
                </div>
              </div>
            }
          </div>
        } @else {
          <div class="products-grid">
            @for (product of products; track product.id) {
              <app-product-card [product]="product" (addToCart)="onAddToCart($event)" />
            }
          </div>
        }
      </div>
    </section>

    <section class="banner-section">
      <div class="container">
        <div class="promo-banner">
          <div class="promo-content">
            <span class="promo-tag">Special offer</span>
            <h3>Free shipping on orders<br>over <strong>$99</strong></h3>
            <p>Valid sitewide. Take advantage today!</p>
            <a routerLink="/products" class="promo-btn">Shop the deal</a>
          </div>
          <div class="promo-visual">
            <div class="promo-circles">
              <div class="circle c1"></div>
              <div class="circle c2"></div>
              <div class="circle c3"></div>
            </div>
            <span class="promo-emoji">🚚</span>
          </div>
        </div>
      </div>
    </section>

    @if (addedProduct) {
      <div class="toast-notification">
        <span>✅ {{ addedProduct.name }} added to cart!</span>
        <a routerLink="/cart">View cart →</a>
      </div>
    }
  `,
  styles: [`
    .hero {
      position: relative;
      min-height: 90vh;
      display: grid;
      grid-template-columns: 1fr 1fr;
      align-items: center;
      padding: 80px 24px;
      max-width: 1280px;
      margin: 0 auto;
      gap: 48px;
      overflow: hidden;
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      pointer-events: none;
    }

    .hero-blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      opacity: 0.12;
    }

    .blob-1 {
      width: 500px;
      height: 500px;
      background: #6c47ff;
      top: -100px;
      right: -100px;
      animation: floatBlob 8s ease-in-out infinite;
    }

    .blob-2 {
      width: 300px;
      height: 300px;
      background: #ff6b6b;
      bottom: 0;
      left: 200px;
      animation: floatBlob 10s ease-in-out infinite reverse;
    }

    .blob-3 {
      width: 200px;
      height: 200px;
      background: #ffd166;
      top: 50%;
      left: 50%;
      animation: floatBlob 12s ease-in-out infinite;
    }

    @keyframes floatBlob {
      0%, 100% { transform: translate(0, 0) scale(1); }
      33% { transform: translate(30px, -20px) scale(1.05); }
      66% { transform: translate(-20px, 30px) scale(0.95); }
    }

    .hero-content {
      position: relative;
      z-index: 1;
    }

    .hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 8px 16px;
      background: rgba(108, 71, 255, 0.12);
      border: 1px solid rgba(108, 71, 255, 0.25);
      border-radius: 100px;
      font-size: 13px;
      font-weight: 500;
      color: #8b6bff;
      margin-bottom: 24px;
    }

    .dot {
      width: 8px;
      height: 8px;
      background: #6c47ff;
      border-radius: 50%;
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { opacity: 1; transform: scale(1); }
      50% { opacity: 0.6; transform: scale(0.8); }
    }

    .hero-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(36px, 5vw, 64px);
      font-weight: 800;
      line-height: 1.1;
      letter-spacing: -1px;
      color: #f0f0ff;
      margin-bottom: 20px;

      span {
        background: linear-gradient(135deg, #6c47ff 0%, #8b6bff 40%, #ffd166 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .hero-subtitle {
      font-size: 17px;
      color: #9898b8;
      line-height: 1.7;
      max-width: 480px;
      margin-bottom: 36px;
    }

    .hero-actions {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 48px;
    }

    .btn-hero-primary {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 14px 28px;
      background: linear-gradient(135deg, #6c47ff, #8b6bff);
      color: white;
      border-radius: 12px;
      font-weight: 600;
      font-size: 15px;
      text-decoration: none;
      transition: all 0.3s;
      box-shadow: 0 8px 24px rgba(108, 71, 255, 0.4);

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 32px rgba(108, 71, 255, 0.55);
      }
    }

    .btn-hero-secondary {
      display: inline-flex;
      align-items: center;
      padding: 14px 24px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      color: #9898b8;
      border-radius: 12px;
      font-weight: 600;
      font-size: 15px;
      text-decoration: none;
      transition: all 0.2s;

      &:hover {
        color: #f0f0ff;
        border-color: rgba(255, 255, 255, 0.2);
        background: rgba(255, 255, 255, 0.08);
      }
    }

    .hero-stats {
      display: flex;
      align-items: center;
      gap: 24px;
    }

    .stat {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .stat-value {
      font-size: 22px;
      font-weight: 800;
      color: #f0f0ff;
      letter-spacing: -0.5px;
    }

    .stat-label {
      font-size: 12px;
      color: #5a5a7a;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }

    .stat-divider {
      width: 1px;
      height: 36px;
      background: rgba(255, 255, 255, 0.08);
    }

    .hero-visual {
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      z-index: 1;
    }

    .hero-card {
      width: 320px;
      background: rgba(19, 19, 26, 0.9);
      border: 1px solid rgba(108, 71, 255, 0.2);
      border-radius: 24px;
      padding: 24px;
      backdrop-filter: blur(20px);
      box-shadow: 0 24px 64px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(108, 71, 255, 0.1);
    }

    .floating {
      animation: float 6s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0); }
      50% { transform: translateY(-16px); }
    }

    .product-preview {
      display: flex;
      flex-direction: column;
      gap: 16px;
      position: relative;
    }

    .preview-img {
      height: 200px;
      background: linear-gradient(135deg, #1c1c26, #2a2a3a);
      border-radius: 16px;
      position: relative;
      overflow: hidden;

      &::after {
        content: '👟';
        font-size: 80px;
        position: absolute;
        inset: 0;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    .preview-info {
      display: flex;
      justify-content: space-between;
      align-items: center;

      span { font-size: 14px; color: #9898b8; }
      strong { font-size: 18px; color: #f0f0ff; font-weight: 700; }
    }

    .preview-badge {
      position: absolute;
      top: 12px;
      left: 12px;
      background: rgba(255, 209, 102, 0.15);
      border: 1px solid rgba(255, 209, 102, 0.3);
      color: #ffd166;
      padding: 4px 10px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 600;
    }

    .categories-section {
      padding: 0 24px 48px;
    }

    .categories-grid {
      max-width: 1280px;
      margin: 0 auto;
      display: flex;
      gap: 12px;
      flex-wrap: wrap;
    }

    .category-chip {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 20px;
      border-radius: 100px;
      cursor: pointer;
      transition: all 0.2s;
      border: 1px solid rgba(255, 255, 255, 0.08);

      &:hover { transform: translateY(-2px); filter: brightness(1.1); }
    }

    .cat-icon { font-size: 18px; }
    .cat-label { font-size: 13px; font-weight: 600; color: #f0f0ff; }

    .featured-section {
      padding: 80px 24px;
    }

    .section-header {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      margin-bottom: 40px;
    }

    .section-eyebrow {
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      color: #6c47ff;
      margin-bottom: 8px;
    }

    .section-title {
      font-family: 'Playfair Display', serif;
      font-size: clamp(24px, 3vw, 36px);
      font-weight: 700;
      color: #f0f0ff;
      line-height: 1.2;

      span {
        background: linear-gradient(135deg, #6c47ff, #8b6bff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .see-all-btn {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      font-size: 14px;
      font-weight: 600;
      color: #6c47ff;
      text-decoration: none;
      padding: 10px 20px;
      border: 1px solid rgba(108, 71, 255, 0.3);
      border-radius: 8px;
      transition: all 0.2s;

      &:hover {
        background: rgba(108, 71, 255, 0.1);
      }
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(4, 1fr);
      gap: 20px;
    }

    .skeleton-card {
      background: #13131a;
      border: 1px solid rgba(255, 255, 255, 0.04);
      border-radius: 16px;
      overflow: hidden;
    }

    .sk-image {
      height: 220px;
    }

    .sk-body {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 6px;
    }

    .sk-line {
      height: 12px;
      border-radius: 4px;
    }

    .skeleton {
      background: linear-gradient(90deg, #13131a 25%, #1c1c26 50%, #13131a 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }

    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    .container {
      max-width: 1280px;
      margin: 0 auto;
    }

    .banner-section {
      padding: 0 24px 80px;
    }

    .promo-banner {
      background: linear-gradient(135deg, rgba(108, 71, 255, 0.15), rgba(139, 107, 255, 0.08));
      border: 1px solid rgba(108, 71, 255, 0.2);
      border-radius: 24px;
      padding: 48px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      overflow: hidden;
      position: relative;
    }

    .promo-content {
      .promo-tag {
        display: inline-block;
        background: rgba(108, 71, 255, 0.2);
        color: #8b6bff;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 0.5px;
        margin-bottom: 16px;
      }

      h3 {
        font-family: 'Playfair Display', serif;
        font-size: 32px;
        font-weight: 700;
        color: #f0f0ff;
        line-height: 1.3;
        margin-bottom: 12px;

        strong { color: #ffd166; }
      }

      p {
        font-size: 15px;
        color: #9898b8;
        margin-bottom: 24px;
      }
    }

    .promo-btn {
      display: inline-flex;
      padding: 12px 28px;
      background: linear-gradient(135deg, #6c47ff, #8b6bff);
      color: white;
      border-radius: 10px;
      font-weight: 600;
      text-decoration: none;
      transition: all 0.2s;
      box-shadow: 0 6px 20px rgba(108, 71, 255, 0.35);

      &:hover { transform: translateY(-2px); }
    }

    .promo-visual {
      position: relative;
      width: 180px;
      height: 180px;
      flex-shrink: 0;
    }

    .promo-circles {
      position: absolute;
      inset: 0;
    }

    .circle {
      position: absolute;
      border-radius: 50%;
      border: 1px solid rgba(108, 71, 255, 0.2);
    }

    .c1 { inset: 0; animation: spin 20s linear infinite; }
    .c2 { inset: 20px; animation: spin 15s linear infinite reverse; }
    .c3 { inset: 40px; animation: spin 10s linear infinite; }

    @keyframes spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    .promo-emoji {
      position: absolute;
      inset: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 64px;
    }

    .toast-notification {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 1000;
      background: #1c1c26;
      border: 1px solid rgba(6, 214, 160, 0.3);
      border-radius: 12px;
      padding: 16px 20px;
      display: flex;
      align-items: center;
      gap: 16px;
      animation: slideInRight 0.3s ease-out;
      box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
      font-size: 14px;

      span { color: #f0f0ff; }
      a { color: #6c47ff; font-weight: 600; text-decoration: none; }
    }

    @keyframes slideInRight {
      from { opacity: 0; transform: translateX(24px); }
      to { opacity: 1; transform: translateX(0); }
    }

    @media (max-width: 1024px) {
      .products-grid { grid-template-columns: repeat(2, 1fr); }
      .hero { grid-template-columns: 1fr; }
      .hero-visual { display: none; }
    }

    @media (max-width: 640px) {
      .products-grid { grid-template-columns: 1fr; }
      .promo-banner { flex-direction: column; }
    }
  `]
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products: Product[] = [];
  loading = true;
  addedProduct: Product | null = null;

  categories = [
    { label: 'Sneakers', icon: '👟', bg: 'rgba(108, 71, 255, 0.1)' },
    { label: 'Clothing', icon: '👕', bg: 'rgba(255, 107, 107, 0.1)' },
    { label: 'Accessories', icon: '⌚', bg: 'rgba(255, 209, 102, 0.1)' },
    { label: 'Electronics', icon: '📱', bg: 'rgba(6, 214, 160, 0.1)' },
    { label: 'Bags', icon: '👜', bg: 'rgba(108, 71, 255, 0.08)' },
    { label: 'Fragrances', icon: '🌸', bg: 'rgba(255, 107, 107, 0.08)' },
  ];

  skeletons = Array(8).fill(0);

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (products) => {
        this.products = products.slice(0, 8);
        this.loading = false;
      },
      error: () => {
        this.loading = false;
      }
    });
  }

  onAddToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.addedProduct = product;
    setTimeout(() => { this.addedProduct = null; }, 3000);
  }
}
