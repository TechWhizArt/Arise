package com.arise.dto;

import java.math.BigDecimal;
import java.util.List;

public class ProductDetailsResponse {

    private Long id;
    private String name;
    private String slug;
    private String description;
    private String brand;
    private String gender;
    private String categoryName;
    private BigDecimal basePrice;

    private Double averageRating;
    private Long reviewCount;

    private List<ProductImageResponse> images;
    private List<ProductVariantResponse> variants;

    public ProductDetailsResponse() {}

    public ProductDetailsResponse(
            Long id,
            String name,
            String slug,
            String description,
            String brand,
            String gender,
            String categoryName,
            BigDecimal basePrice,
            Double averageRating,
            Long reviewCount,
            List<ProductImageResponse> images,
            List<ProductVariantResponse> variants
    ) {
        this.id = id;
        this.name = name;
        this.slug = slug;
        this.description = description;
        this.brand = brand;
        this.gender = gender;
        this.categoryName = categoryName;
        this.basePrice = basePrice;
        this.averageRating = averageRating;
        this.reviewCount = reviewCount;
        this.images = images;
        this.variants = variants;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getSlug() {
        return slug;
    }

    public void setSlug(String slug) {
        this.slug = slug;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getBrand() {
        return brand;
    }

    public void setBrand(String brand) {
        this.brand = brand;
    }

    public String getGender() {
        return gender;
    }

    public void setGender(String gender) {
        this.gender = gender;
    }

    public String getCategoryName() {
        return categoryName;
    }

    public void setCategoryName(String categoryName) {
        this.categoryName = categoryName;
    }

    public BigDecimal getBasePrice() {
        return basePrice;
    }

    public void setBasePrice(BigDecimal basePrice) {
        this.basePrice = basePrice;
    }

    public Double getAverageRating() {
        return averageRating;
    }

    public void setAverageRating(Double averageRating) {
        this.averageRating = averageRating;
    }

    public Long getReviewCount() {
        return reviewCount;
    }

    public void setReviewCount(Long reviewCount) {
        this.reviewCount = reviewCount;
    }

    public List<ProductImageResponse> getImages() {
        return images;
    }

    public void setImages(List<ProductImageResponse> images) {
        this.images = images;
    }

    public List<ProductVariantResponse> getVariants() {
        return variants;
    }

    public void setVariants(List<ProductVariantResponse> variants) {
        this.variants = variants;
    }
}