"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { NavigationMenuLink } from "@/components/ui/navigation-menu";
import { ReactNode } from "react";

interface CategoryCardProps {
  title: string;
  code: number;
  children: ReactNode;
  href: string;
  imageStatic: string;
  imageAnimated?: string;
}

export function CategoryCard({
  title,
  code,
  children,
  href,
  imageStatic,
  imageAnimated,
}: CategoryCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <li className="group">
      <NavigationMenuLink asChild>
        <Link
          href={href}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="block select-none space-y-2 rounded-lg p-2 leading-none no-underline outline-none transition-colors hover:bg-transparent focus:bg-transparent"
        >
          {/* IMAGE CONTAINER */}
          <div className="relative w-full aspect-square rounded-md overflow-hidden bg-white mb-2 flex items-center justify-center p-2">
            {/* STATIC IMAGE (always rendered) */}
            <Image
              src={imageStatic}
              alt={title}
              fill
              priority={false}
              sizes="(max-width: 768px) 50vw, 20vw"
              className={`object-contain transition-opacity duration-200 ${
                hovered && imageAnimated ? "opacity-0" : "opacity-100"
              }`}
            />

            {/* GIF — ONLY RENDERED ON HOVER */}
            {imageAnimated && hovered && (
              <Image
                src={imageAnimated}
                alt={`${title} animation`}
                fill
                unoptimized
                className="object-contain"
              />
            )}
          </div>

          {/* TITLE */}
          <div className="text-sm font-medium leading-none text-center">
            <span className="text-muted-foreground mr-1">{code}.</span>
            {title}
          </div>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
