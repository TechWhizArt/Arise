package com.arise.backend.navigation.service;

import com.arise.backend.navigation.dto.NavigationGroup;
import com.arise.backend.navigation.dto.NavigationLink;
import com.arise.backend.navigation.dto.NavigationMenu;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NavigationService {

    public List<NavigationMenu> getNavigationMenus() {

        NavigationMenu forHim = new NavigationMenu(
                "for-him",
                "FOR HIM",
                List.of(

                        new NavigationGroup(
                                "CATEGORIES",
                                List.of(
                                        new NavigationLink("Tanks", "/collections/men/tanks"),
                                        new NavigationLink("Shirts", "/collections/men/shirts"),
                                        new NavigationLink("Compressions", "/collections/men/compressions"),
                                        new NavigationLink("Longsleeves", "/collections/men/longsleeves"),
                                        new NavigationLink("Shorts", "/collections/men/shorts"),
                                        new NavigationLink("Pants / Jeans", "/collections/men/pants"),
                                        new NavigationLink("Hoodies / Jackets", "/collections/men/hoodies"),
                                        new NavigationLink("Joggers / Sweats", "/collections/men/joggers"),
                                        new NavigationLink("Accessories", "/collections/men/accessories"),
                                        new NavigationLink("Shop All", "/collections/men")
                                )
                        ),

                        new NavigationGroup(
                                "SHOP BY OCCASION",
                                List.of(
                                        new NavigationLink("Gym", "/collections/men/gym"),
                                        new NavigationLink("Essentials", "/collections/men/essentials"),
                                        new NavigationLink("Going Out", "/collections/men/going-out"),
                                        new NavigationLink("Comfy Lounge", "/collections/men/lounge"),
                                        new NavigationLink("Vacation", "/collections/men/vacation"),
                                        new NavigationLink("Streetwear", "/collections/men/streetwear")
                                )
                        ),

                        new NavigationGroup(
                                "FEATURED",
                                List.of(
                                        new NavigationLink("New Arrivals", "/collections/men/new-arrivals"),
                                        new NavigationLink("Restocked", "/collections/men/restocked"),
                                        new NavigationLink("Best Sellers", "/collections/men/best-sellers"),
                                        new NavigationLink("Sale", "/collections/men/sale")
                                )
                        )
                )
        );

        NavigationMenu forHer = new NavigationMenu(
                "for-her",
                "FOR HER",
                List.of(

                        new NavigationGroup(
                                "CATEGORIES",
                                List.of(
                                        new NavigationLink("Sports Bras", "/collections/women/bras"),
                                        new NavigationLink("Tops", "/collections/women/tops"),
                                        new NavigationLink("Bodysuits / Dresses", "/collections/women/bodysuits"),
                                        new NavigationLink("Shorts / Skirts", "/collections/women/shorts"),
                                        new NavigationLink("Leggings", "/collections/women/leggings"),
                                        new NavigationLink("Joggers / Pants", "/collections/women/pants"),
                                        new NavigationLink("Outerwear", "/collections/women/outerwear"),
                                        new NavigationLink("Matching Sets", "/collections/women/sets"),
                                        new NavigationLink("Accessories", "/collections/women/accessories"),
                                        new NavigationLink("Shop All", "/collections/women")
                                )
                        ),

                        new NavigationGroup(
                                "SHOP BY OCCASION",
                                List.of(
                                        new NavigationLink("Gym", "/collections/women/gym"),
                                        new NavigationLink("Yoga & Pilates", "/collections/women/yoga"),
                                        new NavigationLink("Comfy Lounge", "/collections/women/lounge"),
                                        new NavigationLink("Everyday", "/collections/women/everyday")
                                )
                        ),

                        new NavigationGroup(
                                "FEATURED",
                                List.of(
                                        new NavigationLink("New Arrivals", "/collections/women/new-arrivals"),
                                        new NavigationLink("Restocked", "/collections/women/restocked"),
                                        new NavigationLink("Best Sellers", "/collections/women/best-sellers"),
                                        new NavigationLink("Sale", "/collections/women/sale")
                                )
                        )
                )
        );

        return List.of(forHim, forHer);
    }
}