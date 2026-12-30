package com.arise.service.impl;

import com.arise.dto.CategoryResponse;
import com.arise.entity.Category;
import com.arise.exception.ResourceNotFoundException;
import com.arise.repository.CategoryRepository;
import com.arise.service.CategoryService;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class CategoryServiceImpl implements CategoryService {

    private final CategoryRepository categoryRepository;

    public CategoryServiceImpl(CategoryRepository categoryRepository) {
        this.categoryRepository = categoryRepository;
    }

    @Override
    public List<CategoryResponse> getAllCategories() {

        List<Category> parentCategories =
                categoryRepository.findByParentIsNullAndActiveTrueOrderByIdAsc();

        return parentCategories.stream()
                .map(this::mapCategory)
                .toList();
    }

    @Override
    public CategoryResponse getCategoryBySlug(String slug) {

        Category category = categoryRepository
                .findBySlugAndActiveTrue(slug)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Category not found: " + slug
                        )
                );

        return mapCategory(category);
    }

    private CategoryResponse mapCategory(Category category) {

        List<CategoryResponse> subcategories =
                categoryRepository
                        .findByParent_IdAndActiveTrueOrderByNameAsc(
                                category.getId()
                        )
                        .stream()
                        .map(subcategory ->
                                new CategoryResponse(
                                        subcategory.getId(),
                                        subcategory.getName(),
                                        subcategory.getSlug(),
                                        List.of()
                                )
                        )
                        .toList();

        return new CategoryResponse(
                category.getId(),
                category.getName(),
                category.getSlug(),
                subcategories
        );
    }
}