"use client";

import {
  NavigationMenuItem,
  NavigationMenuTrigger,
  NavigationMenuContent,
} from "@/components/ui/navigation-menu";
import { productItems } from "@/constants/products";
import { ProductCard } from "./ProductCard";

export function ProductNavigationItem() {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger className="text-base font-medium bg-transparent">
        Ürünler
      </NavigationMenuTrigger>
      <NavigationMenuContent className="products-dropdown">
        <ul className="grid gap-3 p-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {productItems.map((product, index) => (
            <ProductCard
              key={index}
              title={product.title}
              href={product.href}
              image={product.image}
              unoptimized={product.unoptimized}
            >
              {product.description}
            </ProductCard>
          ))}
        </ul>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
