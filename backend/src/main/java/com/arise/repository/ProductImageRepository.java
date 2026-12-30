package com.arise.repository;

import com.arise.entity.ProductImage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductImageRepository
        extends JpaRepository<ProductImage, Long> {

    // Fetch images belonging to a product in display order
    List<ProductImage> findByProduct_IdOrderByDisplayOrderAsc(Long productId);
}