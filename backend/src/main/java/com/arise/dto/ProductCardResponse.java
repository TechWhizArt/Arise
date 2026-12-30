package com.arise.dto;

import java.math.BigDecimal;

public class ProductCardResponse {

    private Long id;
    private String name;
    private String slug;
    private String brand;
    private String gender;
    private String categoryName;
    private BigDecimal price;
    private String imageUrl;
    private Double averageRating;
    private Long reviewCount;

    public ProductCardResponse() {}

    public ProductCardResponse(Long id, String name, String slug,
                               String brand, String gender,
                               String categoryName, BigDecimal price,
                               String imageUrl, Double averageRating,
                               Long reviewCount) {
        this.id = id;
        this.name = name;
        this.slug = slug;
        this.brand = brand;
        this.gender = gender;
        this.categoryName = categoryName;
        this.price = price;
        this.imageUrl = imageUrl;
        this.averageRating = averageRating;
        this.reviewCount = reviewCount;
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

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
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
}