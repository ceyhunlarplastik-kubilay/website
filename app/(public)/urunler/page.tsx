"use client";

import { motion } from "motion/react";
import Link from "next/link";

import { useCategories } from "@/hooks/categories/useCategory";
import { Spinner } from "@/components/ui/spinner";
import { CategoryCard } from "@/components/navigation/CategoryCard";
import { PageHero } from "@/components/sections/PageHero";

export default function ProductsPage() {
  const { data, isLoading, error } = useCategories();

  return (
    <main>
      {/* ================= HEADER ================= */}
      <PageHero
        title="Ürünler"
        breadcrumbs={[{ label: "Ana Sayfa", href: "/" }, { label: "Ürünler" }]}
      />

      {/* ================= CONTENT ================= */}
      <section className="mx-auto max-w-7xl px-6 py-20">
        {/* Loading */}
        {isLoading && (
          <div className="flex justify-center py-20">
            <Spinner className="h-8 w-8 text-[var(--color-brand)]" />
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-center text-red-600">
            {(error as Error).message}
          </div>
        )}

        {/* Empty */}
        {!isLoading && data?.length === 0 && (
          <div className="text-center text-muted-foreground">
            Ürün kategorisi bulunamadı.
          </div>
        )}

        {/* Grid */}
        {data && data.length > 0 && (
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: {
                  staggerChildren: 0.06,
                },
              },
            }}
            className="
              grid gap-6
              grid-cols-2
              sm:grid-cols-3
              md:grid-cols-4
              lg:grid-cols-6
            "
          >
            {data.map((category) => (
              <motion.li
                key={category._id}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0 },
                }}
              >
                {/* ❗ NavigationMenuLink KULLANMADAN */}
                {/* <Link href={`/category/${category._id}`}> */}
                <CategoryCard
                  title={category.name}
                  code={category.code}
                  // href={`/urun-kategori/${category._id}`}
                  href={`/urun-kategori/${category.slug}`}
                  imageStatic={`/categories/img/${category.code}.jpg`}
                  imageAnimated={`/categories/gif/${category.code}.gif`}
                >
                  {category.description}
                </CategoryCard>
                {/* </Link> */}
              </motion.li>
            ))}
          </motion.ul>
        )}
      </section>
    </main>
  );
}
