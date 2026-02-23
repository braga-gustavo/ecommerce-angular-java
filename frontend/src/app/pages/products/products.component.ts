import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { Product, Category } from '../../models/product.model';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule, ProductCardComponent],
  template: `
    <div class="products-page">
      <div class="page-header">
        <div class="page-header-inner">
          <div>
            <p class="page-eyebrow">Catalog</p>
            <h1 class="page-title">All <span>Products</span></h1>
            <p class="page-subtitle">{{ filteredProducts.length }} products found</p>
          </div>
        </div>
      </div>

      <div class="page-body">
        <aside class="filters-panel">
          <div class="filter-section">
            <h3>Search</h3>
            <div class="search-input">
              <svg width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input type="text" [(ngModel)]="searchTerm" (ngModelChange)="onFilter()"
                     placeholder="Search products...">
            </div>
          </div>

          <div class="filter-section">
            <h3>Category</h3>
            <div class="filter-options">
              <label class="filter-option" [class.selected]="!selectedCategory">
                <input type="radio" name="category" [value]="null" [(ngModel)]="selectedCategory"
                       (change)="onFilter()">
                <span>All</span>
                <span class="option-count">{{ products.length }}</span>
              </label>
              @for (cat of categories; track cat.id) {
                <label class="filter-option" [class.selected]="selectedCategory?.id === cat.id">
                  <input type="radio" name="category" [value]="cat" [(ngModel)]="selectedCategory"
                         (change)="onFilter()">
                  <span>{{ cat.name }}</span>
                </label>
              }
            </div>
          </div>

          <div class="filter-section">
            <h3>Sort by</h3>
            <select class="sort-select" [(ngModel)]="sortBy" (ngModelChange)="onFilter()">
              <option value="default">Relevance</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </aside>

        <main class="products-main">
          <div class="toolbar">
            <div class="active-filters">
              @if (searchTerm) {
                <span class="filter-chip">
                  "{{ searchTerm }}"
                  <button (click)="clearSearch()">×</button>
                </span>
              }
              @if (selectedCategory) {
                <span class="filter-chip">
                  {{ selectedCategory.name }}
                  <button (click)="clearCategory()">×</button>
                </span>
              }
            </div>

            <div class="view-toggle">
              <button [class.active]="viewMode === 'grid'" (click)="viewMode = 'grid'">
                <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
                  <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
                </svg>
              </button>
              <button [class.active]="viewMode === 'list'" (click)="viewMode = 'list'">
                <svg width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </svg>
              </button>
            </div>
          </div>

          @if (loading) {
            <div class="products-grid">
              @for (s of skeletons; track s) {
                <div class="skeleton-card">
                  <div class="sk-image skeleton"></div>
                  <div class="sk-body">
                    <div class="skeleton" style="height: 12px; width: 60%; border-radius: 4px;"></div>
                    <div class="skeleton" style="height: 18px; width: 90%; margin-top: 8px; border-radius: 4px;"></div>
                  </div>
                </div>
              }
            </div>
          } @else if (filteredProducts.length === 0) {
            <div class="empty-state">
              <span class="empty-icon">🔍</span>
              <h3>No products found</h3>
              <p>Try adjusting the filters or search for something else</p>
              <button class="btn-clear" (click)="clearFilters()">Clear filters</button>
            </div>
          } @else {
            <div class="products-grid" [class.list-view]="viewMode === 'list'">
              @for (product of filteredProducts; track product.id) {
                <app-product-card [product]="product" (addToCart)="onAddToCart($event)" />
              }
            </div>
          }
        </main>
      </div>
    </div>
  `,
  styles: [`
    .products-page {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .page-header {
      padding: 48px 0 32px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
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
      margin-bottom: 8px;

      span {
        background: linear-gradient(135deg, #6c47ff, #8b6bff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .page-subtitle {
      font-size: 14px;
      color: #5a5a7a;
    }

    .page-body {
      display: grid;
      grid-template-columns: 260px 1fr;
      gap: 40px;
      padding-bottom: 80px;
    }

    .filters-panel {
      display: flex;
      flex-direction: column;
      gap: 32px;
    }

    .filter-section {
      h3 {
        font-size: 12px;
        font-weight: 600;
        text-transform: uppercase;
        letter-spacing: 1px;
        color: #5a5a7a;
        margin-bottom: 12px;
      }
    }

    .search-input {
      position: relative;
      display: flex;
      align-items: center;

      svg {
        position: absolute;
        left: 12px;
        color: #5a5a7a;
        pointer-events: none;
      }

      input {
        width: 100%;
        padding: 10px 12px 10px 38px;
        background: #13131a;
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 10px;
        color: #f0f0ff;
        font-size: 13px;
        transition: all 0.2s;

        &::placeholder { color: #5a5a7a; }

        &:focus {
          outline: none;
          border-color: rgba(108, 71, 255, 0.4);
          box-shadow: 0 0 0 3px rgba(108, 71, 255, 0.1);
        }
      }
    }

    .filter-options {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }

    .filter-option {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 8px 12px;
      border-radius: 8px;
      cursor: pointer;
      transition: all 0.15s;
      font-size: 14px;
      color: #9898b8;

      &:hover { background: rgba(255, 255, 255, 0.04); color: #f0f0ff; }

      &.selected {
        background: rgba(108, 71, 255, 0.1);
        color: #8b6bff;
      }

      input { display: none; }

      span:first-of-type { flex: 1; }
    }

    .option-count {
      font-size: 11px;
      color: #5a5a7a;
    }

    .sort-select {
      width: 100%;
      padding: 10px 12px;
      background: #13131a;
      border: 1px solid rgba(255, 255, 255, 0.08);
      border-radius: 10px;
      color: #f0f0ff;
      font-size: 13px;
      cursor: pointer;

      &:focus { outline: none; border-color: rgba(108, 71, 255, 0.4); }

      option { background: #13131a; }
    }

    .products-main { min-width: 0; }

    .toolbar {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 24px;
    }

    .active-filters {
      display: flex;
      gap: 8px;
      flex-wrap: wrap;
    }

    .filter-chip {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 6px 12px;
      background: rgba(108, 71, 255, 0.12);
      border: 1px solid rgba(108, 71, 255, 0.25);
      border-radius: 100px;
      font-size: 12px;
      font-weight: 500;
      color: #8b6bff;

      button {
        background: none;
        border: none;
        color: inherit;
        cursor: pointer;
        font-size: 16px;
        line-height: 1;
        opacity: 0.7;
        &:hover { opacity: 1; }
      }
    }

    .view-toggle {
      display: flex;
      gap: 4px;
      background: #13131a;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 8px;
      padding: 4px;

      button {
        width: 32px;
        height: 32px;
        border-radius: 6px;
        background: none;
        color: #5a5a7a;
        border: none;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.15s;

        &.active {
          background: rgba(108, 71, 255, 0.15);
          color: #8b6bff;
        }

        &:hover:not(.active) { color: #9898b8; }
      }
    }

    .products-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 20px;

      &.list-view {
        grid-template-columns: 1fr;
      }
    }

    .skeleton-card {
      background: #13131a;
      border-radius: 16px;
      overflow: hidden;
    }

    .sk-image {
      height: 200px;
    }

    .sk-body {
      padding: 16px;
      display: flex;
      flex-direction: column;
      gap: 8px;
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

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 80px 40px;
      gap: 16px;
      text-align: center;

      .empty-icon { font-size: 48px; }

      h3 { font-size: 20px; font-weight: 600; color: #f0f0ff; }

      p { font-size: 14px; color: #5a5a7a; }
    }

    .btn-clear {
      padding: 10px 24px;
      background: rgba(108, 71, 255, 0.12);
      border: 1px solid rgba(108, 71, 255, 0.25);
      color: #8b6bff;
      border-radius: 8px;
      font-size: 14px;
      font-weight: 600;
      cursor: pointer;
      transition: all 0.2s;

      &:hover { background: rgba(108, 71, 255, 0.2); }
    }

    @media (max-width: 1024px) {
      .page-body { grid-template-columns: 1fr; }
      .filters-panel { display: none; }
      .products-grid { grid-template-columns: repeat(2, 1fr); }
    }

    @media (max-width: 640px) {
      .products-grid { grid-template-columns: 1fr; }
    }
  `]
})
export class ProductsComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  products: Product[] = [];
  filteredProducts: Product[] = [];
  categories: Category[] = [];
  loading = true;
  searchTerm = '';
  selectedCategory: Category | null = null;
  sortBy = 'default';
  viewMode: 'grid' | 'list' = 'grid';
  skeletons = Array(9).fill(0);

  ngOnInit(): void {
    this.productService.getProducts().subscribe({
      next: (p) => { this.products = p; this.filteredProducts = p; this.loading = false; }
    });
    this.productService.getCategories().subscribe({
      next: (c) => { this.categories = c; }
    });
  }

  onFilter(): void {
    let result = [...this.products];

    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(term) || p.description?.toLowerCase().includes(term)
      );
    }

    if (this.selectedCategory) {
      result = result.filter(p => p.category?.id === this.selectedCategory!.id);
    }

    if (this.sortBy === 'price-asc') result.sort((a, b) => a.price - b.price);
    else if (this.sortBy === 'price-desc') result.sort((a, b) => b.price - a.price);
    else if (this.sortBy === 'name') result.sort((a, b) => a.name.localeCompare(b.name));

    this.filteredProducts = result;
  }

  clearSearch(): void { this.searchTerm = ''; this.onFilter(); }
  clearCategory(): void { this.selectedCategory = null; this.onFilter(); }
  clearFilters(): void { this.searchTerm = ''; this.selectedCategory = null; this.sortBy = 'default'; this.onFilter(); }
  onAddToCart(product: Product): void { this.cartService.addToCart(product); }
}
