package com.arise.repository;

import com.arise.entity.Category;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CategoryRepository extends JpaRepository<Category, Long> {

    // Fetch Men and Women parent categories
    List<Category> findByParentIsNullAndActiveTrueOrderByIdAsc();

    // Fetch subcategories belonging to a parent category
    List<Category> findByParent_IdAndActiveTrueOrderByNameAsc(Long parentId);

    // Find category using its slug
    Optional<Category> findBySlugAndActiveTrue(String slug);
}