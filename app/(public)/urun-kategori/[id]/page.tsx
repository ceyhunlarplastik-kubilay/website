"use client";

import { useParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";

import { useCategory } from "@/hooks/categories/useCategory";
import { useProducts } from "@/hooks/products/useProduct";
import { Spinner } from "@/components/ui/spinner";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { PageHero } from "@/components/sections/PageHero";

/* ------------------------------------------------------------------ */
/* Page */
/* ------------------------------------------------------------------ */

export default function UrunKategoriPage() {
  const params = useParams<{ id: string }>();
  const categoryId = params.id;

  const { data: category, isLoading: isCategoryLoading } =
    useCategory(categoryId);

  const { data, isLoading, error } = useProducts({
    categoryId,
    page: 1,
    limit: 24,
  });

  /* ----------------------------- Loading ---------------------------- */

  if (isCategoryLoading || isLoading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner className="h-8 w-8" />
      </div>
    );
  }

  /* ------------------------------ Error ------------------------------ */

  if (error) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-red-600">
        Ürünler yüklenirken bir hata oluştu.
      </div>
    );
  }

  /* ------------------------------ Empty ------------------------------ */

  if (!data || data.items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-neutral-500">
        Bu kategoriye ait ürün bulunamadı.
      </div>
    );
  }

  /* ----------------------------- Content ----------------------------- */

  return (
    <main>
      {/* HEADER */}
      <PageHero
        title={category?.name ?? "Kategori"}
        breadcrumbs={[
          { label: "Ana Sayfa", href: "/" },
          { label: "Ürünler", href: "/urunler" },
          { label: category?.name ?? "Kategori" },
        ]}
      />

      {/* CONTENT */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        {/* GRID */}
        <motion.ul
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08 } },
          }}
          className="grid gap-8 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5"
        >
          {data.items.map((product) => (
            <motion.li
              key={product.productKey}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.35, ease: "easeOut" },
                },
              }}
            >
              <Link
                href={`/urun/${product.productKey}`}
                className="group block h-full"
              >
                <Card className="h-full border-0 shadow-none transition hover:shadow-xl relative">
                  {/* Badge - Card'ın dışına taşırmak için absolute */}
                  <Badge
                    variant="brand"
                    className="
                    absolute top-4 right-4 z-10
                    h-8 min-w-8
                    rounded-full
                    px-2
                    text-[12px]
                    font-mono
                    tabular-nums
                    backdrop-blur
                  "
                  >
                    SKU {product.productKey}
                  </Badge>

                  {/* IMAGE - Flex ile tam ortalanmış */}
                  <div className="pt-8 pb-6 flex items-center justify-center">
                    <div className="relative w-[80%] aspect-square max-w-[300px] rounded-full border border-neutral-300 bg-white overflow-hidden">
                      <Image
                        src={product.mainImage?.url ?? "/product-example.jpg"}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 70vw, (max-width: 1024px) 40vw, 320px"
                        className="object-contain p-6 sm:p-8 transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  {/* CONTENT */}
                  <CardContent className="px-5 pb-6 text-center">
                    {/* Product Name */}
                    <h3 className="text-sm font-semibold text-neutral-900 line-clamp-2">
                      {product.name}
                    </h3>
                    <span className="text-sm text-neutral-500 line-clamp-2">
                      {product.variantCount} variant
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </motion.li>
          ))}
        </motion.ul>
      </section>
    </main>
  );
}
