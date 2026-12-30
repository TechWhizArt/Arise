package com.arise.repository;

import com.arise.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, Long> {

    // Find inventory using product variant ID
    Optional<Inventory> findByVariant_Id(Long variantId);
}