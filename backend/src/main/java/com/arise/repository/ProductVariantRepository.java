package com.arise.repository;

import com.arise.entity.ProductVariant;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductVariantRepository
        extends JpaRepository<ProductVariant, Long> {

    // Fetch active variants of a product
    List<ProductVariant> findByProduct_IdAndActiveTrue(Long productId);

    // Find variant using SKU
    Optional<ProductVariant> findBySku(String sku);

    // Find all variants belonging to a product
    List<ProductVariant> findByProduct_Id(Long productId);
}