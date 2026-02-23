package com.ecommerce.config;

import com.ecommerce.model.Category;
import com.ecommerce.model.Product;
import com.ecommerce.repository.CategoryRepository;
import com.ecommerce.repository.ProductRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import java.math.BigDecimal;
import java.util.List;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner seedDatabase(CategoryRepository catRepo, ProductRepository prodRepo) {
        return args -> {
            if (catRepo.count() > 0) return;

            Category electronics = catRepo.save(new Category(null, "Electronics", "Smartphones, laptops & accessories", null));
            Category fashion = catRepo.save(new Category(null, "Fashion", "Clothing, shoes & accessories", null));
            Category home = catRepo.save(new Category(null, "Home & Living", "Furniture, decor & kitchen", null));
            Category sports = catRepo.save(new Category(null, "Sports", "Equipment & activewear", null));
            Category beauty = catRepo.save(new Category(null, "Beauty", "Skincare & fragrances", null));

            prodRepo.saveAll(List.of(
                prod("iPhone 15 Pro", "A17 Pro chip, 48MP camera, titanium design.", new BigDecimal("999.99"), 15, "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=500&q=80", electronics),
                prod("MacBook Air M3", "Ultra-thin, fanless, 18h battery life.", new BigDecimal("1299.99"), 10, "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500&q=80", electronics),
                prod("Sony WH-1000XM5", "Best-in-class noise cancellation, 30h battery.", new BigDecimal("349.99"), 30, "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80", electronics),
                prod("Nike Air Max 270", "Max Air cushioning, breathable mesh upper.", new BigDecimal("149.99"), 50, "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&q=80", fashion),
                prod("Levi's 501 Jeans", "Classic straight-fit, 100% cotton denim.", new BigDecimal("79.99"), 40, "https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&q=80", fashion),
                prod("The North Face Jacket", "Water-repellent, 600-fill goose down insulation.", new BigDecimal("229.99"), 20, "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&q=80", fashion),
                prod("Nespresso Vertuo", "5 cup sizes, barcode-reading brew technology.", new BigDecimal("199.99"), 22, "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=500&q=80", home),
                prod("KitchenAid Mixer", "575W, 10 speeds, stainless steel bowl.", new BigDecimal("449.99"), 10, "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&q=80", home),
                prod("Manduka Yoga Mat", "6mm cushioning, eco-certified, lifetime guarantee.", new BigDecimal("139.99"), 35, "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=500&q=80", sports),
                prod("Garmin Forerunner 265", "GPS running watch, AMOLED display, HRV tracking.", new BigDecimal("449.99"), 18, "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=500&q=80", sports),
                prod("Chanel No. 5 EDP", "The world's most iconic fragrance, floral & elegant.", new BigDecimal("149.99"), 25, "https://images.unsplash.com/photo-1541643600914-78b084683702?w=500&q=80", beauty),
                prod("Dyson Airwrap", "Styles & dries with no extreme heat, for all hair types.", new BigDecimal("599.99"), 12, "https://images.unsplash.com/photo-1522338242992-e1a54906a8da?w=500&q=80", beauty)
            ));
        };
    }

    private Product prod(String name, String desc, BigDecimal price, int stock, String img, Category cat) {
        Product p = new Product();
        p.setName(name);
        p.setDescription(desc);
        p.setPrice(price);
        p.setStock(stock);
        p.setImageUrl(img);
        p.setCategory(cat);
        return p;
    }
}
