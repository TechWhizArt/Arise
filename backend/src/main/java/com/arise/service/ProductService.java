package com.arise.service;

import com.arise.dto.ProductCardResponse;
import com.arise.dto.ProductDetailsResponse;

import java.util.List;

public interface ProductService {

    List<ProductCardResponse> getAllProducts();

    List<ProductCardResponse> getFeaturedProducts();

    List<ProductCardResponse> getProductsByCategory(String categorySlug);

    ProductDetailsResponse getProductById(Long id);

    ProductDetailsResponse getProductBySlug(String slug);
}