"use client";

import { useCategories } from "@/hooks/categories/useCategory";

export default function AboutProductsSection() {
  const { data, isLoading, error } = useCategories();

  return (
    <section
      className="py-20"
      style={{ backgroundColor: "var(--color-section-bg)" }}
    >
      <div className="mx-auto max-w-7xl px-6">
        {/* Header – SOLA YASLI */}
        <div className="mb-12">
          <p className="text-sm font-semibold tracking-wide text-[var(--color-brand)]">
            ÜRETİM GRUPLARIMIZ:
          </p>
        </div>

        {/* States */}
        {isLoading && (
          <p className="text-base text-muted-foreground">Yükleniyor…</p>
        )}

        {error && (
          <p className="text-base text-destructive">
            Hata: {(error as Error).message}
          </p>
        )}

        {!isLoading && !error && (!data || data.length === 0) && (
          <p className="text-base text-muted-foreground">Liste bulunamadı.</p>
        )}

        {/* List */}
        {data && data.length > 0 && (
          <ul className="grid gap-x-12 gap-y-4 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {data.map((category) => (
              <li
                key={category._id}
                className="flex items-start gap-3 text-base text-muted-foreground"
              >
                {/* Bullet */}
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-muted-foreground/60" />

                {/* Name */}
                <span className="leading-relaxed hover:text-[var(--color-brand)] transition-colors">
                  {category.name}
                </span>
              </li>
            ))}
          </ul>
        )}

        {/* Closing paragraph – TAM GENİŞLİK, SOLA YASLI */}
        <p className="mt-16 text-lg md:text-base leading-relaxed text-muted-foreground">
          Ayrıca müşterilerimizin plastik, bakalit, kauçuk ve metal aksesuar ve
          bağlantı elemanı olarak özel ürün talep etmesi durumunda ürünlerinin
          Ar-Ge’sini yapıyor; prototiplerini üretiyor; seri üretim için
          kalıplarını hazırlıyor ve seri üretimlerini sağlıyoruz. Bu şekilde
          müşterilerimizin ürün üretim sürecini tek bir noktadan, sıfırdan yüze
          takip etmelerini sağlıyoruz.
        </p>
      </div>
    </section>
  );
}
