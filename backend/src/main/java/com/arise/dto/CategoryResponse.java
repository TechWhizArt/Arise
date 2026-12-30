package com.arise.dto;

import java.util.List;

public class CategoryResponse {

    private Long id;
    private String name;
    private String slug;
    private List<CategoryResponse> subcategories;

    public CategoryResponse() {}

    public CategoryResponse(Long id, String name, String slug,
                            List<CategoryResponse> subcategories) {
        this.id = id;
        this.name = name;
        this.slug = slug;
        this.subcategories = subcategories;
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

    public List<CategoryResponse> getSubcategories() {
        return subcategories;
    }

    public void setSubcategories(List<CategoryResponse> subcategories) {
        this.subcategories = subcategories;
    }
}