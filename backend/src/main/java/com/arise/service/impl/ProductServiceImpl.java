
package com.arise.service.impl;

import com.arise.dto.ProductCardResponse;
import com.arise.dto.ProductDetailsResponse;
import com.arise.entity.Category;
import com.arise.entity.Product;
import com.arise.exception.ResourceNotFoundException;
import com.arise.mapper.ProductMapper;
import com.arise.repository.CategoryRepository;
import com.arise.repository.ProductRepository;
import com.arise.service.ProductService;

import org.springframework.context.annotation.Profile;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional(readOnly = true)
public class ProductServiceImpl implements ProductService {

    private final ProductRepository productRepository;
    private final CategoryRepository categoryRepository;
    private final ProductMapper productMapper;

    public ProductServiceImpl(
            ProductRepository productRepository,
            CategoryRepository categoryRepository,
            ProductMapper productMapper
    ) {
        this.productRepository = productRepository;
        this.categoryRepository = categoryRepository;
        this.productMapper = productMapper;
    }

    @Override
    public List<ProductCardResponse> getAllProducts() {
        return productRepository
                .findByActiveTrueOrderByCreatedAtDesc()
                .stream()
                .map(productMapper::toProductCardResponse)
                .toList();
    }

    @Override
    public List<ProductCardResponse> getFeaturedProducts() {
        return productRepository
                .findByActiveTrueAndFeaturedTrueOrderByCreatedAtDesc()
                .stream()
                .map(productMapper::toProductCardResponse)
                .toList();
    }

    @Override
    public List<ProductCardResponse> getProductsByCategory(String categorySlug) {
        Category category = categoryRepository
                .findBySlugAndActiveTrue(categorySlug)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Category not found: " + categorySlug
                        )
                );

        return productRepository
                .findActiveProductsByCategory(category.getId())
                .stream()
                .map(productMapper::toProductCardResponse)
                .toList();
    }

    @Override
    public ProductDetailsResponse getProductById(Long id) {
        Product product = productRepository
                .findByIdAndActiveTrue(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found with ID: " + id
                        )
                );

        return productMapper.toProductDetailsResponse(product);
    }

    @Override
    public ProductDetailsResponse getProductBySlug(String slug) {
        Product product = productRepository
                .findBySlugAndActiveTrue(slug)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Product not found: " + slug
                        )
                );

        return productMapper.toProductDetailsResponse(product);
    }
}
