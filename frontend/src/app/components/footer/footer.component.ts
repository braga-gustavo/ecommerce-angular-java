import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="brand-name">🛍️ Luxe<span>Shop</span></span>
          <p>The best online shopping experience. Quality and style in every detail.</p>
        </div>

        <div class="footer-links">
          <h4>Company</h4>
          <a href="#">About us</a>
          <a href="#">Careers</a>
          <a href="#">Press</a>
        </div>

        <div class="footer-links">
          <h4>Support</h4>
          <a href="#">Help center</a>
          <a href="#">Return policy</a>
          <a href="#">Contact us</a>
        </div>

        <div class="footer-links">
          <h4>Social Media</h4>
          <a href="#">Instagram</a>
          <a href="#">TikTok</a>
          <a href="#">Pinterest</a>
        </div>
      </div>

      <div class="footer-bottom">
        <p>© 2024 LuxeShop. All rights reserved.</p>
        <div class="payment-badges">
          <span>Visa</span>
          <span>Mastercard</span>
          <span>Pix</span>
        </div>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #0d0d14;
      border-top: 1px solid rgba(255, 255, 255, 0.06);
      padding: 64px 24px 32px;
      margin-top: 80px;
    }

    .footer-inner {
      max-width: 1280px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 48px;
      padding-bottom: 48px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.06);
    }

    .brand-name {
      font-size: 20px;
      font-weight: 800;
      color: #f0f0ff;
      letter-spacing: -0.5px;
      display: block;
      margin-bottom: 16px;

      span {
        background: linear-gradient(135deg, #6c47ff, #8b6bff);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .footer-brand p {
      font-size: 14px;
      color: #5a5a7a;
      line-height: 1.7;
      max-width: 260px;
    }

    .footer-links {
      display: flex;
      flex-direction: column;
      gap: 12px;

      h4 {
        font-size: 13px;
        font-weight: 600;
        color: #f0f0ff;
        text-transform: uppercase;
        letter-spacing: 1px;
        margin-bottom: 4px;
      }

      a {
        font-size: 14px;
        color: #5a5a7a;
        text-decoration: none;
        transition: color 0.2s;

        &:hover { color: #9898b8; }
      }
    }

    .footer-bottom {
      max-width: 1280px;
      margin: 24px auto 0;
      display: flex;
      align-items: center;
      justify-content: space-between;

      p {
        font-size: 13px;
        color: #5a5a7a;
      }
    }

    .payment-badges {
      display: flex;
      gap: 8px;

      span {
        padding: 4px 10px;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.08);
        border-radius: 6px;
        font-size: 11px;
        font-weight: 600;
        color: #5a5a7a;
      }
    }

    @media (max-width: 1024px) {
      .footer-inner { grid-template-columns: 1fr 1fr; }
    }

    @media (max-width: 640px) {
      .footer-inner { grid-template-columns: 1fr; }
      .footer-bottom { flex-direction: column; gap: 16px; }
    }
  `]
})
export class FooterComponent {}
