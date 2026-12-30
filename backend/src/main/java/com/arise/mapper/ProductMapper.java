package com.arise.mapper;

import com.arise.dto.*;
import com.arise.entity.*;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class ProductMapper {

    // Convert ProductImage entity into response DTO
    public ProductImageResponse toImageResponse(ProductImage image) {

        return new ProductImageResponse(
                image.getId(),
                image.getImageUrl(),
                image.getAltText(),
                image.getDisplayOrder(),
                image.getPrimary()
        );
    }

    // Convert ProductVariant entity into response DTO
    public ProductVariantResponse toVariantResponse(ProductVariant variant) {

        Integer availableQuantity = 0;

        if (variant.getInventory() != null) {
            availableQuantity =
                    variant.getInventory().getAvailableQuantity();
        }

        return new ProductVariantResponse(
                variant.getId(),
                variant.getSku(),
                variant.getSize(),
                variant.getColor(),
                variant.getPrice(),
                availableQuantity
        );
    }

    // Convert Product entity into product card DTO
    public ProductCardResponse toProductCardResponse(Product product) {

        String imageUrl = product.getImages()
                .stream()
                .filter(image -> Boolean.TRUE.equals(image.getPrimary()))
                .findFirst()
                .or(() -> product.getImages().stream().findFirst())
                .map(ProductImage::getImageUrl)
                .orElse(null);

        List<Review> approvedReviews = product.getReviews()
                .stream()
                .filter(review -> Boolean.TRUE.equals(review.getApproved()))
                .toList();

        Double averageRating = approvedReviews.isEmpty()
                ? 0.0
                : approvedReviews.stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0.0);

        Long reviewCount = (long) approvedReviews.size();

        String categoryName = product.getCategory() != null
                ? product.getCategory().getName()
                : null;

        return new ProductCardResponse(
                product.getId(),
                product.getName(),
                product.getSlug(),
                product.getBrand(),
                product.getGender(),
                categoryName,
                product.getBasePrice(),
                imageUrl,
                averageRating,
                reviewCount
        );
    }

    // Convert Product entity into complete product details DTO
    public ProductDetailsResponse toProductDetailsResponse(Product product) {

        List<ProductImageResponse> images = product.getImages()
                .stream()
                .map(this::toImageResponse)
                .toList();

        List<ProductVariantResponse> variants = product.getVariants()
                .stream()
                .filter(variant -> Boolean.TRUE.equals(variant.getActive()))
                .map(this::toVariantResponse)
                .toList();

        List<Review> approvedReviews = product.getReviews()
                .stream()
                .filter(review -> Boolean.TRUE.equals(review.getApproved()))
                .toList();

        Double averageRating = approvedReviews.isEmpty()
                ? 0.0
                : approvedReviews.stream()
                .mapToInt(Review::getRating)
                .average()
                .orElse(0.0);

        Long reviewCount = (long) approvedReviews.size();

        String categoryName = product.getCategory() != null
                ? product.getCategory().getName()
                : null;

        return new ProductDetailsResponse(
                product.getId(),
                product.getName(),
                product.getSlug(),
                product.getDescription(),
                product.getBrand(),
                product.getGender(),
                categoryName,
                product.getBasePrice(),
                averageRating,
                reviewCount,
                images,
                variants
        );
    }
}