"use client";

import {
  NavigationMenu,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { catalogItems } from "@/constants/catalog";
import { CorporateNavigationItem } from "@/components/navigation/CorporateNavigationItem";
import { NavigationItem } from "@/components/navigation/CatalogNavigationItem";
import { ProductNavigationItem } from "@/components/navigation/ProductNavigationItem";
import { ServicesNavigationItem } from "@/components/navigation/ServicesNavigationItem";
import { SupportNavigationItem } from "@/components/navigation/SupportNavigationItem";

export const NavigationGroup = () => {
  return (
    // CENTER NAVIGATION - Absolutely centered
    <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 hidden lg:block">
      <NavigationMenu className="navbar-fixed-positioning">
        <NavigationMenuList className="flex space-x-1">
          {/* KURUMSAL */}
          <CorporateNavigationItem />

          {/* ÜRÜNLER - Geniş ve Merkeze Hizalı */}
          <ProductNavigationItem />

          {/* HİZMETLER */}
          <ServicesNavigationItem />

          {/* KATALOGLAR */}
          <NavigationItem title="Kataloglar" items={catalogItems} />

          {/* DESTEK */}
          <SupportNavigationItem />
        </NavigationMenuList>
      </NavigationMenu>
    </div>
  );
};
