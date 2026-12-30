
package com.arise.config;

import com.arise.entity.Category;
import com.arise.entity.Product;
import com.arise.entity.ProductImage;
import com.arise.entity.ProductVariant;
import com.arise.entity.Inventory;

import tools.jackson.core.type.TypeReference;
import tools.jackson.databind.json.JsonMapper;

import jakarta.persistence.EntityManager;
import jakarta.persistence.PersistenceContext;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Profile;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.io.InputStream;
import java.math.BigDecimal;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Component
@Profile("local")
public class DemoDataLoader implements CommandLineRunner {

    private final JsonMapper jsonMapper;

    @PersistenceContext
    private EntityManager entityManager;

    public DemoDataLoader(JsonMapper jsonMapper) {
        this.jsonMapper = jsonMapper;
    }

    @Override
    @Transactional
    public void run(String... args) throws Exception {

        ClassPathResource resource =
                new ClassPathResource("demo/products.json");

        try (InputStream inputStream = resource.getInputStream()) {

            CatalogData catalog = jsonMapper.readValue(
                    inputStream,
                    new TypeReference<CatalogData>() {}
            );

            System.out.println("\n================================");
            System.out.println("       ARISE DEMO DATA");
            System.out.println("================================");

            Map<String, Category> categories =
                    loadCategories(catalog.categories());

            int insertedProducts = 0;
            int skippedProducts = 0;
            int insertedVariants = 0;
            int insertedImages = 0;
            int updatedImages = 0;

            for (ProductData data : catalog.products()) {

                Category category = categories.get(data.categorySlug());

                if (category == null) {
                    throw new IllegalStateException(
                            "Category not found: " + data.categorySlug()
                    );
                }

                if (data.imageUrl() == null || data.imageUrl().isBlank()) {
                    throw new IllegalStateException(
                            "Image URL missing for product: " + data.name()
                    );
                }

                Product product = findProductBySlug(data.slug());

                if (product == null) {

                    product = new Product();

                    product.setName(data.name());
                    product.setSlug(data.slug());
                    product.setDescription(data.description());
                    product.setBrand(data.brand());
                    product.setGender(data.gender());
                    product.setBasePrice(data.basePrice());
                    product.setFeatured(data.featured());
                    product.setActive(true);
                    product.setCategory(category);

                    entityManager.persist(product);
                    entityManager.flush();

                    insertedProducts++;

                    System.out.println(
                            "Inserted product: " + data.name()
                    );

                    // Create variants and inventory only for new products.
                    for (VariantData variantData : data.variants()) {

                        ProductVariant variant = new ProductVariant();

                        variant.setProduct(product);
                        variant.setSku(variantData.sku());
                        variant.setColor(variantData.color());
                        variant.setSize(variantData.size());
                        variant.setPrice(variantData.price());
                        variant.setActive(true);

                        entityManager.persist(variant);

                        Inventory inventory = new Inventory();

                        inventory.setVariant(variant);
                        inventory.setAvailableQuantity(variantData.stock());
                        inventory.setReservedQuantity(0);

                        entityManager.persist(inventory);

                        variant.setInventory(inventory);

                        insertedVariants++;
                    }

                } else {

                    skippedProducts++;

                    System.out.println(
                            "Existing product: " + data.name()
                    );
                }

                // Process images for BOTH new and existing products.
                boolean imageInserted =
                        addOrUpdatePrimaryImage(product, data);

                if (imageInserted) {
                    insertedImages++;
                } else {
                    updatedImages++;
                }
            }

            entityManager.flush();

            System.out.println("--------------------------------");
            System.out.println("Categories processed: " + categories.size());
            System.out.println("Products inserted: " + insertedProducts);
            System.out.println("Products skipped: " + skippedProducts);
            System.out.println("Variants inserted: " + insertedVariants);
            System.out.println("Images inserted: " + insertedImages);
            System.out.println("Images already present: " + updatedImages);
            System.out.println("--------------------------------");
            System.out.println("ARISE DEMO DATA LOADING COMPLETE");
            System.out.println("================================\n");
        }
    }

    private boolean addOrUpdatePrimaryImage(
            Product product,
            ProductData data
    ) {

        List<ProductImage> images = entityManager.createQuery(
                        "SELECT pi FROM ProductImage pi " +
                                "WHERE pi.product = :product",
                        ProductImage.class
                )
                .setParameter("product", product)
                .getResultList();

        ProductImage primaryImage = null;

        // Find an existing record with the same URL.
        for (ProductImage image : images) {

            if (data.imageUrl().equals(image.getImageUrl())) {
                primaryImage = image;
                break;
            }
        }

        boolean inserted = false;

        // Insert only if this image URL does not already exist.
        if (primaryImage == null) {

            primaryImage = new ProductImage();
            primaryImage.setProduct(product);
            primaryImage.setImageUrl(data.imageUrl());
            primaryImage.setAltText(data.name());
            primaryImage.setDisplayOrder(0);

            entityManager.persist(primaryImage);

            inserted = true;
        }

        // Make this the product's primary image.
        // Demote any previously primary images.
        for (ProductImage image : images) {
            image.setPrimary(false);
        }

        primaryImage.setPrimary(true);
        primaryImage.setDisplayOrder(0);
        primaryImage.setAltText(data.name());

        return inserted;
    }

    private Map<String, Category> loadCategories(
            List<CategoryData> categoryData
    ) {

        Map<String, Category> categories = new HashMap<>();

        // First pass: create or update parent categories.
        for (CategoryData data : categoryData) {

            if (data.parentSlug() != null) {
                continue;
            }

            Category category = findCategoryBySlug(data.slug());

            if (category == null) {
                category = new Category();
                category.setSlug(data.slug());
                entityManager.persist(category);
            }

            category.setName(data.name());
            category.setDescription(data.description());
            category.setActive(true);
            category.setParent(null);

            categories.put(data.slug(), category);
        }

        // Second pass: create or update child categories.
        for (CategoryData data : categoryData) {

            if (data.parentSlug() == null) {
                continue;
            }

            Category parent = categories.get(data.parentSlug());

            if (parent == null) {
                parent = findCategoryBySlug(data.parentSlug());
            }

            if (parent == null) {
                throw new IllegalStateException(
                        "Parent category not found: " + data.parentSlug()
                );
            }

            Category category = findCategoryBySlug(data.slug());

            if (category == null) {
                category = new Category();
                category.setSlug(data.slug());
                entityManager.persist(category);
            }

            category.setName(data.name());
            category.setDescription(data.description());
            category.setActive(true);
            category.setParent(parent);

            categories.put(data.slug(), category);
        }

        entityManager.flush();

        return categories;
    }

    private Category findCategoryBySlug(String slug) {

        List<Category> results = entityManager.createQuery(
                        "SELECT c FROM Category c WHERE c.slug = :slug",
                        Category.class
                )
                .setParameter("slug", slug)
                .setMaxResults(1)
                .getResultList();

        return results.isEmpty() ? null : results.get(0);
    }

    private Product findProductBySlug(String slug) {

        List<Product> results = entityManager.createQuery(
                        "SELECT p FROM Product p WHERE p.slug = :slug",
                        Product.class
                )
                .setParameter("slug", slug)
                .setMaxResults(1)
                .getResultList();

        return results.isEmpty() ? null : results.get(0);
    }

    public record CatalogData(
            List<CategoryData> categories,
            List<ProductData> products
    ) {}

    public record CategoryData(
            String name,
            String slug,
            String description,
            String parentSlug
    ) {}

    public record ProductData(
            String name,
            String slug,
            String description,
            String brand,
            String gender,
            String categorySlug,
            BigDecimal basePrice,
            boolean featured,
            String imageUrl,
            List<VariantData> variants
    ) {}

    public record VariantData(
            String sku,
            String color,
            String size,
            BigDecimal price,
            int stock
    ) {}
}
