package com.arise.backend.navigation.dto;

import java.util.List;

public record NavigationMenu(
        String id,
        String label,
        List<NavigationGroup> groups
) {}