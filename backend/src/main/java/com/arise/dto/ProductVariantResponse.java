package com.arise.dto;

import java.math.BigDecimal;

public class ProductVariantResponse {

    private Long id;
    private String sku;
    private String size;
    private String color;
    private BigDecimal price;
    private Integer availableQuantity;

    public ProductVariantResponse() {}

    public ProductVariantResponse(Long id, String sku, String size,
                                  String color, BigDecimal price,
                                  Integer availableQuantity) {
        this.id = id;
        this.sku = sku;
        this.size = size;
        this.color = color;
        this.price = price;
        this.availableQuantity = availableQuantity;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSku() {
        return sku;
    }

    public void setSku(String sku) {
        this.sku = sku;
    }

    public String getSize() {
        return size;
    }

    public void setSize(String size) {
        this.size = size;
    }

    public String getColor() {
        return color;
    }

    public void setColor(String color) {
        this.color = color;
    }

    public BigDecimal getPrice() {
        return price;
    }

    public void setPrice(BigDecimal price) {
        this.price = price;
    }

    public Integer getAvailableQuantity() {
        return availableQuantity;
    }

    public void setAvailableQuantity(Integer availableQuantity) {
        this.availableQuantity = availableQuantity;
    }
}