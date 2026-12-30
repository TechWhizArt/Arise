package com.arise.repository;

import com.arise.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ReviewRepository extends JpaRepository<Review, Long> {

    // Fetch approved reviews for a product
    List<Review> findByProduct_IdAndApprovedTrue(Long productId);

    // Count approved reviews for a product
    long countByProduct_IdAndApprovedTrue(Long productId);
}