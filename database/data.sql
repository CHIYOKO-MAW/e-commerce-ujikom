-- SQL dump for products table (MySQL/MariaDB)
-- Generated for JWD practice project.

CREATE TABLE IF NOT EXISTS `products` (
  `id` bigint unsigned NOT NULL AUTO_INCREMENT,
  `thumbnail` varchar(2048) NOT NULL,
  `kategori` varchar(100) NOT NULL,
  `nama_produk` varchar(255) NOT NULL,
  `harga` decimal(15,2) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO `products` (`thumbnail`, `kategori`, `nama_produk`, `harga`, `created_at`, `updated_at`) VALUES
('https://images.unsplash.com/photo-1632661674596-df8be070a5c5?auto=format&fit=crop&w=300&q=80', 'Iphone', 'Iphone 13 Pro', 12000000.00, NOW(), NOW()),
('https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?auto=format&fit=crop&w=300&q=80', 'Samsung', 'Samsung X Flip', 20000000.00, NOW(), NOW()),
('https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=300&q=80', 'Xiaomi', 'Xiaomi Redmi Note 11 Pro', 3200000.00, NOW(), NOW());
