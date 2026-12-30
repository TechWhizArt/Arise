package com.arise.navigation.dto;

import java.util.List;

public record NavigationGroup(
        String title,
        List<NavigationLink> links
) {}