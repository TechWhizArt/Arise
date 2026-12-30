package com.arise.controller;

import com.arise.dto.ProductCardResponse;
import com.arise.dto.ProductDetailsResponse;
import com.arise.service.ProductService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/products")
public class ProductController {

    private final ProductService productService;

    public ProductController(ProductService productService) {
        this.productService = productService;
    }

    // GET /api/products
    @GetMapping
    public ResponseEntity<List<ProductCardResponse>> getAllProducts() {

        return ResponseEntity.ok(
                productService.getAllProducts()
        );
    }

    // GET /api/products/featured
    @GetMapping("/featured")
    public ResponseEntity<List<ProductCardResponse>> getFeaturedProducts() {

        return ResponseEntity.ok(
                productService.getFeaturedProducts()
        );
    }

    // GET /api/products/category/men
    @GetMapping("/category/{categorySlug}")
    public ResponseEntity<List<ProductCardResponse>> getProductsByCategory(
            @PathVariable String categorySlug
    ) {

        return ResponseEntity.ok(
                productService.getProductsByCategory(categorySlug)
        );
    }

    // GET /api/products/slug/phantom-hoodie
    @GetMapping("/slug/{slug}")
    public ResponseEntity<ProductDetailsResponse> getProductBySlug(
            @PathVariable String slug
    ) {

        return ResponseEntity.ok(
                productService.getProductBySlug(slug)
        );
    }

    // GET /api/products/1
    @GetMapping("/{id}")
    public ResponseEntity<ProductDetailsResponse> getProductById(
            @PathVariable Long id
    ) {

        return ResponseEntity.ok(
                productService.getProductById(id)
        );
    }
}