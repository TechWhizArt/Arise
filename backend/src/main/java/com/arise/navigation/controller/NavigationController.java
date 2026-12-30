package com.arise.navigation.controller;

import com.arise.navigation.dto.NavigationMenu;
import com.arise.navigation.service.NavigationService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/navigation")
@CrossOrigin(origins = "${app.frontend-url:http://localhost:5173}")
public class NavigationController {

    private final NavigationService navigationService;

    public NavigationController(NavigationService navigationService) {
        this.navigationService = navigationService;
    }

    @GetMapping
    public List<NavigationMenu> getNavigation() {
        return navigationService.getNavigationMenus();
    }
}
