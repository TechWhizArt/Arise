package com.arise.backend.navigation.dto;

import java.util.List;

public record NavigationGroup(
        String title,
        List<NavigationLink> links
) {}