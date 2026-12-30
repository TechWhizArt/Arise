package com.arise.repository;

import com.arise.entity.Product;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface ProductRepository extends JpaRepository<Product, Long> {

    // Fetch all active products
    @EntityGraph(attributePaths = {"category"})
    List<Product> findByActiveTrueOrderByCreatedAtDesc();

    // Fetch products belonging to a category.
    // Also includes products in its direct subcategories.
    @EntityGraph(attributePaths = {"category"})
    @Query("""
            SELECT p
            FROM Product p
            WHERE p.active = true
            AND (
                p.category.id = :categoryId
                OR p.category.parent.id = :categoryId
            )
            ORDER BY p.createdAt DESC
            """)
    List<Product> findActiveProductsByCategory(
            @Param("categoryId") Long categoryId
    );

    // Fetch a product using its slug
    @EntityGraph(attributePaths = {"category"})
    Optional<Product> findBySlugAndActiveTrue(String slug);

    // Fetch a product using its ID
    @EntityGraph(attributePaths = {"category"})
    Optional<Product> findByIdAndActiveTrue(Long id);

    // Fetch featured products
    @EntityGraph(attributePaths = {"category"})
    List<Product> findByActiveTrueAndFeaturedTrueOrderByCreatedAtDesc();
}