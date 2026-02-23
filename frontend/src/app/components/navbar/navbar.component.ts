import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <nav class="navbar">
      <div class="nav-inner">
        <a routerLink="/" class="brand">
          <span class="brand-icon">🛍️</span>
          <span class="brand-name">Luxe<span>Shop</span></span>
        </a>

        <ul class="nav-links">
          <li><a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a></li>
          <li><a routerLink="/products" routerLinkActive="active">Products</a></li>
          <li><a routerLink="/orders" routerLinkActive="active">Orders</a></li>
        </ul>

        <div class="nav-actions">
          <button class="search-btn">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
          </button>

          <a routerLink="/cart" class="cart-btn">
            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/>
              <line x1="3" y1="6" x2="21" y2="6"/>
              <path d="M16 10a4 4 0 0 1-8 0"/>
            </svg>
            @if (cart.itemCount() > 0) {
              <span class="cart-badge">{{ cart.itemCount() }}</span>
            }
          </a>

          <button class="avatar-btn">
            <span>G</span>
          </button>
        </div>
      </div>
    </nav>
  `,
  styles: [`
    .navbar {
      position: sticky;
      top: 0;
      z-index: 100;
      background: rgba(10, 10, 15, 0.85);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
      height: 72px;
    }

    .nav-inner {
      max-width: 1280px;
      margin: 0 auto;
      padding: 0 24px;
      height: 100%;
      display: flex;
      align-items: center;
      gap: 48px;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 10px;
      text-decoration: none;
      flex-shrink: 0;
    }

    .brand-icon {
      font-size: 24px;
    }

    .brand-name {
      font-size: 20px;
      font-weight: 800;
      letter-spacing: -0.5px;
      color: #f0f0ff;

      span {
        background: linear-gradient(135deg, #6c47ff, #8b6bff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 4px;
      list-style: none;
      flex: 1;

      a {
        display: block;
        padding: 8px 16px;
        border-radius: 8px;
        font-size: 14px;
        font-weight: 500;
        color: #9898b8;
        text-decoration: none;
        transition: all 0.2s;

        &:hover {
          color: #f0f0ff;
          background: rgba(255, 255, 255, 0.06);
        }

        &.active {
          color: #f0f0ff;
          background: rgba(108, 71, 255, 0.15);
        }
      }
    }

    .nav-actions {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-left: auto;
    }

    .search-btn, .cart-btn, .avatar-btn {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border-radius: 10px;
      border: 1px solid rgba(255, 255, 255, 0.08);
      background: rgba(255, 255, 255, 0.04);
      color: #9898b8;
      cursor: pointer;
      transition: all 0.2s;
      text-decoration: none;
      position: relative;

      &:hover {
        background: rgba(255, 255, 255, 0.09);
        color: #f0f0ff;
        border-color: rgba(108, 71, 255, 0.3);
      }
    }

    .cart-badge {
      position: absolute;
      top: -6px;
      right: -6px;
      width: 18px;
      height: 18px;
      background: linear-gradient(135deg, #6c47ff, #8b6bff);
      color: white;
      border-radius: 50%;
      font-size: 10px;
      font-weight: 700;
      display: flex;
      align-items: center;
      justify-content: center;
      border: 2px solid #0a0a0f;
    }

    .avatar-btn {
      width: 36px;
      height: 36px;
      background: linear-gradient(135deg, #6c47ff, #8b6bff);
      color: white;
      font-weight: 700;
      font-size: 14px;
      border: none;
    }

    @media (max-width: 640px) {
      .nav-links { display: none; }
    }
  `]
})
export class NavbarComponent {
  cart = inject(CartService);
}
