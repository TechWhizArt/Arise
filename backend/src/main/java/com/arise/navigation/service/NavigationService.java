package com.arise.navigation.service;

import com.arise.navigation.dto.NavigationGroup;
import com.arise.navigation.dto.NavigationLink;
import com.arise.navigation.dto.NavigationMenu;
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
                                        new NavigationLink("All", "/collections/men/tanks"),
                                        new NavigationLink("Compressions", "/collections/men/shirts"),
                                        new NavigationLink("Hoodies", "/collections/men/compressions"),
                                        new NavigationLink("Joggers", "/collections/men/longsleeves"),
                                        new NavigationLink("Shorts", "/collections/men/shorts")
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
                                        new NavigationLink("All", "/collections/women/tanks"),
                                        new NavigationLink("Compressions", "/collections/women/shirts"),
                                        new NavigationLink("Hoodies", "/collections/women/compressions"),
                                        new NavigationLink("Joggers", "/collections/women/longsleeves"),
                                        new NavigationLink("Shorts", "/collections/women/shorts")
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
