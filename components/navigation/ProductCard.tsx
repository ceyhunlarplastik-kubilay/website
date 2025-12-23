"use client";

import Link from "next/link";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { ReactNode } from "react";
import Image from "next/image";

interface ProductCardProps {
  title: string;
  children: ReactNode;
  href: string;
  image: string;
  unoptimized?: boolean;
}

export function ProductCard({
  title,
  children,
  href,
  image,
  unoptimized,
}: ProductCardProps) {
  return (
    <li className="group">
      <NavigationMenuLink asChild>
        <Link
          href={href}
          className="block select-ne space-y-2 rounded-lg p-3 leading-none no-underline outline-none transition-all hover:bg-accent focus:bg-accent"
        >
          <div className="relative w-full h-32 rounded-md overflow-hidden bg-muted mb-2">
            <Image
              src={image}
              alt={title}
              fill
              className="object-cover transition-transform group-hover:scale-105"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              unoptimized={unoptimized}
            />
          </div>
          <div className="text-sm font-semibold leading-none">{title}</div>
          <p className="line-clamp-2 text-xs leading-snug text-muted-foreground">
            {children}
          </p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
