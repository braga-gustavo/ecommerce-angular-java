import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { OrderService } from '../../services/order.service';
import { Order } from '../../models/product.model';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="orders-page">
      <div class="page-header">
        <p class="page-eyebrow">History</p>
        <h1 class="page-title">My <span>Orders</span></h1>
      </div>

      @if (loading) {
        <div class="orders-list">
          @for (s of skeletons; track s) {
            <div class="skeleton-order skeleton"></div>
          }
        </div>
      } @else if (orders.length === 0) {
        <div class="empty-state">
          <span class="empty-icon">📦</span>
          <h2>No orders yet</h2>
          <p>You haven't made any purchases yet. Why not explore our products?</p>
          <a routerLink="/products" class="btn-shop">Start shopping</a>
        </div>
      } @else {
        <div class="orders-list">
          @for (order of orders; track order.id) {
            <div class="order-card">
              <div class="order-header">
                <div class="order-id">
                  <span class="order-label">Order</span>
                  <span class="order-number">#{{ order.id.toString().padStart(6, '0') }}</span>
                </div>
                <div class="order-meta">
                  <span class="order-date">{{ order.createdAt | date:'dd/MM/yyyy' }}</span>
                  <span class="status-badge" [class]="'status-' + order.status.toLowerCase()">
                    {{ statusLabels[order.status] }}
                  </span>
                </div>
              </div>

              <div class="order-items-preview">
                @for (item of order.items.slice(0, 3); track item.id) {
                  <div class="preview-item">
                    <div class="preview-img">
                      <img [src]="item.product?.imageUrl || fallback" [alt]="item.product?.name">
                    </div>
                    <div class="preview-info">
                      <span class="preview-name">{{ item.product?.name }}</span>
                      <span class="preview-qty">Qty: {{ item.quantity }}</span>
                    </div>
                    <span class="preview-price">{{ item.unitPrice | currency:'BRL':'symbol':'1.2-2' }}</span>
                  </div>
                }
                @if (order.items.length > 3) {
                  <div class="more-items">+{{ order.items.length - 3 }} more items</div>
                }
              </div>

              <div class="order-footer">
                <div class="order-total">
                  <span>Order total</span>
                  <strong>{{ order.total | currency:'BRL':'symbol':'1.2-2' }}</strong>
                </div>

                <div class="order-progress">
                  @for (step of statusSteps; track step.key) {
                    <div class="progress-step"
                         [class.done]="isStepDone(order.status, step.key)"
                         [class.current]="order.status === step.key">
                      <div class="step-dot"></div>
                      <span class="step-label">{{ step.label }}</span>
                    </div>
                  }
                </div>
              </div>
            </div>
          }
        </div>
      }
    </div>
  `,
  styles: [`
    .orders-page {
      max-width: 1280px;
      margin: 0 auto;
      padding: 48px 24px 80px;
    }

    .page-header { margin-bottom: 40px; }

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

      span {
        background: linear-gradient(135deg, #6c47ff, #8b6bff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .orders-list {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .skeleton-order {
      height: 200px;
      border-radius: 20px;
      background: linear-gradient(90deg, #13131a 25%, #1c1c26 50%, #13131a 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }

    @keyframes shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    .order-card {
      background: #13131a;
      border: 1px solid rgba(255, 255, 255, 0.06);
      border-radius: 20px;
      overflow: hidden;
      transition: all 0.2s;

      &:hover { border-color: rgba(108, 71, 255, 0.2); }
    }

    .order-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 20px 24px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.04);
    }

    .order-id {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }

    .order-label { font-size: 11px; color: #5a5a7a; text-transform: uppercase; letter-spacing: 0.5px; }
    .order-number { font-size: 18px; font-weight: 700; color: #f0f0ff; }

    .order-meta { display: flex; align-items: center; gap: 16px; }
    .order-date { font-size: 13px; color: #5a5a7a; }

    .status-badge {
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.5px;

      &.status-pending { background: rgba(255, 209, 102, 0.12); color: #ffd166; border: 1px solid rgba(255, 209, 102, 0.25); }
      &.status-confirmed { background: rgba(108, 71, 255, 0.12); color: #8b6bff; border: 1px solid rgba(108, 71, 255, 0.25); }
      &.status-shipped { background: rgba(6, 214, 160, 0.1); color: #06d6a0; border: 1px solid rgba(6, 214, 160, 0.25); }
      &.status-delivered { background: rgba(6, 214, 160, 0.15); color: #06d6a0; border: 1px solid rgba(6, 214, 160, 0.3); }
      &.status-cancelled { background: rgba(255, 107, 107, 0.1); color: #ff6b6b; border: 1px solid rgba(255, 107, 107, 0.25); }
    }

    .order-items-preview {
      padding: 16px 24px;
      display: flex;
      flex-direction: column;
      gap: 12px;
    }

    .preview-item {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .preview-img {
      width: 48px;
      height: 48px;
      border-radius: 10px;
      overflow: hidden;
      background: #1c1c26;
      flex-shrink: 0;

      img { width: 100%; height: 100%; object-fit: cover; }
    }

    .preview-info { flex: 1; }
    .preview-name { font-size: 14px; color: #f0f0ff; display: block; }
    .preview-qty { font-size: 12px; color: #5a5a7a; }
    .preview-price { font-size: 14px; font-weight: 600; color: #9898b8; }

    .more-items {
      font-size: 13px;
      color: #5a5a7a;
      padding: 4px 0;
    }

    .order-footer {
      padding: 20px 24px;
      background: rgba(255, 255, 255, 0.02);
      border-top: 1px solid rgba(255, 255, 255, 0.04);
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px;
    }

    .order-total {
      display: flex;
      flex-direction: column;
      gap: 2px;

      span { font-size: 12px; color: #5a5a7a; text-transform: uppercase; letter-spacing: 0.5px; }
      strong { font-size: 22px; font-weight: 700; color: #f0f0ff; }
    }

    .order-progress {
      display: flex;
      align-items: center;
      gap: 0;
      flex: 1;
      max-width: 500px;
    }

    .progress-step {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 6px;
      position: relative;

      &:not(:last-child)::after {
        content: '';
        position: absolute;
        top: 7px;
        left: 50%;
        right: -50%;
        height: 2px;
        background: rgba(255, 255, 255, 0.06);
      }

      &.done::after { background: rgba(108, 71, 255, 0.5); }
    }

    .step-dot {
      width: 14px;
      height: 14px;
      border-radius: 50%;
      background: #2a2a38;
      border: 2px solid rgba(255, 255, 255, 0.1);
      position: relative;
      z-index: 1;
      transition: all 0.3s;
    }

    .progress-step.done .step-dot {
      background: #6c47ff;
      border-color: #8b6bff;
      box-shadow: 0 0 8px rgba(108, 71, 255, 0.5);
    }

    .progress-step.current .step-dot {
      background: #6c47ff;
      border-color: #8b6bff;
      box-shadow: 0 0 12px rgba(108, 71, 255, 0.7);
      animation: pulse 2s infinite;
    }

    @keyframes pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.2); }
    }

    .step-label {
      font-size: 10px;
      color: #5a5a7a;
      text-align: center;
      white-space: nowrap;
    }

    .progress-step.done .step-label, .progress-step.current .step-label { color: #8b6bff; }

    .empty-state {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 100px 40px;
      text-align: center;
      gap: 16px;

      .empty-icon { font-size: 64px; }
      h2 { font-size: 24px; font-weight: 700; color: #f0f0ff; }
      p { font-size: 15px; color: #5a5a7a; }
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
      box-shadow: 0 8px 24px rgba(108, 71, 255, 0.35);
    }

    @media (max-width: 640px) {
      .order-footer { flex-direction: column; align-items: flex-start; }
      .order-progress { display: none; }
    }
  `]
})
export class OrdersComponent implements OnInit {
  private orderService = inject(OrderService);

  orders: Order[] = [];
  loading = true;
  skeletons = Array(3).fill(0);
  fallback = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=100&q=80';

  statusLabels: Record<string, string> = {
    PENDING: 'Pending',
    CONFIRMED: 'Confirmed',
    SHIPPED: 'Shipped',
    DELIVERED: 'Delivered',
    CANCELLED: 'Cancelled'
  };

  statusSteps = [
    { key: 'PENDING', label: 'Placed' },
    { key: 'CONFIRMED', label: 'Confirmed' },
    { key: 'SHIPPED', label: 'Shipped' },
    { key: 'DELIVERED', label: 'Delivered' }
  ];

  statusOrder = ['PENDING', 'CONFIRMED', 'SHIPPED', 'DELIVERED'];

  ngOnInit(): void {
    this.orderService.getOrders().subscribe({
      next: (orders) => { this.orders = orders; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }

  isStepDone(currentStatus: string, stepKey: string): boolean {
    const currentIndex = this.statusOrder.indexOf(currentStatus);
    const stepIndex = this.statusOrder.indexOf(stepKey);
    return stepIndex <= currentIndex;
  }
}
