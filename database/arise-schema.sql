
CREATE DATABASE IF NOT EXISTS arise_db
    CHARACTER SET utf8mb4
    COLLATE utf8mb4_unicode_ci;

USE arise_db;

-- ==========================================
-- 1. ROLES AND USERS
-- ==========================================

CREATE TABLE roles (
                       id BIGINT AUTO_INCREMENT PRIMARY KEY,
                       name VARCHAR(30) NOT NULL UNIQUE
) ENGINE=InnoDB;

CREATE TABLE users (
                       id BIGINT AUTO_INCREMENT PRIMARY KEY,
                       full_name VARCHAR(120) NOT NULL,
                       email VARCHAR(150) NOT NULL UNIQUE,
                       password_hash VARCHAR(255) NOT NULL,
                       phone VARCHAR(20),
                       enabled BOOLEAN NOT NULL DEFAULT TRUE,
                       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                       updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                           ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

CREATE TABLE user_roles (
                            user_id BIGINT NOT NULL,
                            role_id BIGINT NOT NULL,
                            PRIMARY KEY (user_id, role_id),
                            FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                            FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE addresses (
                           id BIGINT AUTO_INCREMENT PRIMARY KEY,
                           user_id BIGINT NOT NULL,
                           full_name VARCHAR(120) NOT NULL,
                           phone VARCHAR(20) NOT NULL,
                           address_line1 VARCHAR(255) NOT NULL,
                           address_line2 VARCHAR(255),
                           city VARCHAR(100) NOT NULL,
                           state VARCHAR(100) NOT NULL,
                           postal_code VARCHAR(15) NOT NULL,
                           country VARCHAR(100) NOT NULL DEFAULT 'India',
                           is_default BOOLEAN NOT NULL DEFAULT FALSE,
                           created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                           FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
                           INDEX idx_addresses_user (user_id)
) ENGINE=InnoDB;

-- ==========================================
-- 2. PRODUCT CATEGORIES
-- ==========================================

CREATE TABLE categories (
                            id BIGINT AUTO_INCREMENT PRIMARY KEY,
                            name VARCHAR(100) NOT NULL,
                            slug VARCHAR(120) NOT NULL UNIQUE,
                            description TEXT,
                            parent_id BIGINT,
                            active BOOLEAN NOT NULL DEFAULT TRUE,
                            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                            FOREIGN KEY (parent_id) REFERENCES categories(id)
                                ON DELETE SET NULL
) ENGINE=InnoDB;

-- ==========================================
-- 3. PRODUCTS
-- ==========================================

CREATE TABLE products (
                          id BIGINT AUTO_INCREMENT PRIMARY KEY,
                          category_id BIGINT,
                          name VARCHAR(180) NOT NULL,
                          slug VARCHAR(200) NOT NULL UNIQUE,
                          description TEXT,
                          brand VARCHAR(100),
                          gender VARCHAR(30),
                          base_price DECIMAL(10,2) NOT NULL,
                          active BOOLEAN NOT NULL DEFAULT TRUE,
                          featured BOOLEAN NOT NULL DEFAULT FALSE,
                          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                              ON UPDATE CURRENT_TIMESTAMP,
                          FOREIGN KEY (category_id) REFERENCES categories(id)
                              ON DELETE SET NULL,
                          INDEX idx_products_category (category_id),
                          INDEX idx_products_active (active)
) ENGINE=InnoDB;

CREATE TABLE product_images (
                                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                product_id BIGINT NOT NULL,
                                image_url VARCHAR(1000) NOT NULL,
                                alt_text VARCHAR(255),
                                display_order INT NOT NULL DEFAULT 0,
                                is_primary BOOLEAN NOT NULL DEFAULT FALSE,
                                FOREIGN KEY (product_id) REFERENCES products(id)
                                    ON DELETE CASCADE,
                                INDEX idx_product_images (product_id, display_order)
) ENGINE=InnoDB;

-- A product can have multiple sizes and colours.
-- Each combination has its own SKU.

CREATE TABLE product_variants (
                                  id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                  product_id BIGINT NOT NULL,
                                  sku VARCHAR(80) NOT NULL UNIQUE,
                                  size VARCHAR(30),
                                  color VARCHAR(50),
                                  price DECIMAL(10,2) NOT NULL,
                                  active BOOLEAN NOT NULL DEFAULT TRUE,
                                  FOREIGN KEY (product_id) REFERENCES products(id)
                                      ON DELETE CASCADE,
                                  INDEX idx_variants_product (product_id)
) ENGINE=InnoDB;

-- ==========================================
-- 4. INVENTORY
-- ==========================================

CREATE TABLE inventory (
                           id BIGINT AUTO_INCREMENT PRIMARY KEY,
                           variant_id BIGINT NOT NULL UNIQUE,
                           available_quantity INT NOT NULL DEFAULT 0,
                           reserved_quantity INT NOT NULL DEFAULT 0,
                           updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                               ON UPDATE CURRENT_TIMESTAMP,
                           FOREIGN KEY (variant_id) REFERENCES product_variants(id)
                               ON DELETE CASCADE
) ENGINE=InnoDB;

-- ==========================================
-- 5. CART AND WISHLIST
-- ==========================================

CREATE TABLE carts (
                       id BIGINT AUTO_INCREMENT PRIMARY KEY,
                       user_id BIGINT NOT NULL UNIQUE,
                       created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                       updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                           ON UPDATE CURRENT_TIMESTAMP,
                       FOREIGN KEY (user_id) REFERENCES users(id)
                           ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE cart_items (
                            id BIGINT AUTO_INCREMENT PRIMARY KEY,
                            cart_id BIGINT NOT NULL,
                            variant_id BIGINT NOT NULL,
                            quantity INT NOT NULL,
                            added_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                            FOREIGN KEY (cart_id) REFERENCES carts(id)
                                ON DELETE CASCADE,
                            FOREIGN KEY (variant_id) REFERENCES product_variants(id),
                            UNIQUE KEY uk_cart_variant (cart_id, variant_id)
) ENGINE=InnoDB;

CREATE TABLE wishlists (
                           id BIGINT AUTO_INCREMENT PRIMARY KEY,
                           user_id BIGINT NOT NULL UNIQUE,
                           created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                           FOREIGN KEY (user_id) REFERENCES users(id)
                               ON DELETE CASCADE
) ENGINE=InnoDB;

CREATE TABLE wishlist_items (
                                id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                wishlist_id BIGINT NOT NULL,
                                product_id BIGINT NOT NULL,
                                added_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                                FOREIGN KEY (wishlist_id) REFERENCES wishlists(id)
                                    ON DELETE CASCADE,
                                FOREIGN KEY (product_id) REFERENCES products(id)
                                    ON DELETE CASCADE,
                                UNIQUE KEY uk_wishlist_product (wishlist_id, product_id)
) ENGINE=InnoDB;

-- ==========================================
-- 6. COUPONS
-- ==========================================

CREATE TABLE coupons (
                         id BIGINT AUTO_INCREMENT PRIMARY KEY,
                         code VARCHAR(50) NOT NULL UNIQUE,
                         discount_type VARCHAR(20) NOT NULL,
                         discount_value DECIMAL(10,2) NOT NULL,
                         minimum_order_value DECIMAL(10,2) NOT NULL DEFAULT 0,
                         maximum_discount DECIMAL(10,2),
                         usage_limit INT,
                         used_count INT NOT NULL DEFAULT 0,
                         starts_at DATETIME,
                         expires_at DATETIME,
                         active BOOLEAN NOT NULL DEFAULT TRUE
) ENGINE=InnoDB;

-- ==========================================
-- 7. ORDERS
-- ==========================================

CREATE TABLE orders (
                        id BIGINT AUTO_INCREMENT PRIMARY KEY,
                        order_number VARCHAR(50) NOT NULL UNIQUE,
                        user_id BIGINT NOT NULL,
                        coupon_id BIGINT,
                        subtotal DECIMAL(10,2) NOT NULL,
                        discount_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
                        shipping_charge DECIMAL(10,2) NOT NULL DEFAULT 0,
                        total_amount DECIMAL(10,2) NOT NULL,
                        order_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
                        payment_status VARCHAR(30) NOT NULL DEFAULT 'PENDING',

    -- Address snapshot: preserve the address used at checkout.
                        shipping_name VARCHAR(120) NOT NULL,
                        shipping_phone VARCHAR(20) NOT NULL,
                        shipping_address_line1 VARCHAR(255) NOT NULL,
                        shipping_address_line2 VARCHAR(255),
                        shipping_city VARCHAR(100) NOT NULL,
                        shipping_state VARCHAR(100) NOT NULL,
                        shipping_postal_code VARCHAR(15) NOT NULL,
                        shipping_country VARCHAR(100) NOT NULL DEFAULT 'India',

                        created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                        updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                            ON UPDATE CURRENT_TIMESTAMP,

                        FOREIGN KEY (user_id) REFERENCES users(id),
                        FOREIGN KEY (coupon_id) REFERENCES coupons(id)
                            ON DELETE SET NULL,
                        INDEX idx_orders_user (user_id),
                        INDEX idx_orders_status (order_status)
) ENGINE=InnoDB;

CREATE TABLE order_items (
                             id BIGINT AUTO_INCREMENT PRIMARY KEY,
                             order_id BIGINT NOT NULL,
                             variant_id BIGINT,
                             product_name VARCHAR(180) NOT NULL,
                             sku VARCHAR(80),
                             size VARCHAR(30),
                             color VARCHAR(50),
                             unit_price DECIMAL(10,2) NOT NULL,
                             quantity INT NOT NULL,
                             line_total DECIMAL(10,2) NOT NULL,
                             FOREIGN KEY (order_id) REFERENCES orders(id)
                                 ON DELETE CASCADE,
                             FOREIGN KEY (variant_id) REFERENCES product_variants(id)
                                 ON DELETE SET NULL
) ENGINE=InnoDB;

-- ==========================================
-- 8. PAYMENTS
-- ==========================================

CREATE TABLE payments (
                          id BIGINT AUTO_INCREMENT PRIMARY KEY,
                          order_id BIGINT NOT NULL,
                          provider VARCHAR(50) NOT NULL,
                          provider_payment_id VARCHAR(150),
                          provider_order_id VARCHAR(150),
                          amount DECIMAL(10,2) NOT NULL,
                          payment_method VARCHAR(50),
                          status VARCHAR(30) NOT NULL DEFAULT 'PENDING',
                          created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                          updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
                              ON UPDATE CURRENT_TIMESTAMP,
                          FOREIGN KEY (order_id) REFERENCES orders(id),
                          INDEX idx_payments_order (order_id)
) ENGINE=InnoDB;

-- ==========================================
-- 9. SHIPPING AND EKART TRACKING
-- ==========================================

CREATE TABLE shipments (
                           id BIGINT AUTO_INCREMENT PRIMARY KEY,
                           order_id BIGINT NOT NULL UNIQUE,
                           courier_name VARCHAR(80) NOT NULL DEFAULT 'EKART',
                           courier_order_id VARCHAR(150),
                           tracking_number VARCHAR(150),
                           status VARCHAR(40) NOT NULL DEFAULT 'PENDING',
                           shipped_at DATETIME,
                           delivered_at DATETIME,
                           created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                           FOREIGN KEY (order_id) REFERENCES orders(id)
) ENGINE=InnoDB;

CREATE TABLE shipment_tracking (
                                   id BIGINT AUTO_INCREMENT PRIMARY KEY,
                                   shipment_id BIGINT NOT NULL,
                                   tracking_status VARCHAR(80) NOT NULL,
                                   location VARCHAR(180),
                                   description TEXT,
                                   event_time DATETIME NOT NULL,
                                   FOREIGN KEY (shipment_id) REFERENCES shipments(id)
                                       ON DELETE CASCADE,
                                   INDEX idx_tracking_shipment (shipment_id, event_time)
) ENGINE=InnoDB;

-- ==========================================
-- 10. PRODUCT REVIEWS
-- ==========================================

CREATE TABLE reviews (
                         id BIGINT AUTO_INCREMENT PRIMARY KEY,
                         user_id BIGINT NOT NULL,
                         product_id BIGINT NOT NULL,
                         rating INT NOT NULL,
                         comment TEXT,
                         approved BOOLEAN NOT NULL DEFAULT FALSE,
                         created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                         FOREIGN KEY (user_id) REFERENCES users(id),
                         FOREIGN KEY (product_id) REFERENCES products(id),
                         UNIQUE KEY uk_user_product_review (user_id, product_id)
) ENGINE=InnoDB;

-- ==========================================
-- 11. INITIAL DEMO DATA
-- ==========================================

INSERT INTO roles (name)
VALUES ('CUSTOMER'), ('ADMIN')
    ON DUPLICATE KEY UPDATE name = VALUES(name);

INSERT INTO categories (name, slug)
VALUES
    ('Men', 'men'),
    ('Women', 'women'),
    ('T-Shirts', 't-shirts'),
    ('Hoodies', 'hoodies'),
    ('Joggers', 'joggers'),
    ('Shorts', 'shorts'),
    ('Accessories', 'accessories')
    ON DUPLICATE KEY UPDATE name = VALUES(name);

-- Verify database creation
SHOW TABLES;
