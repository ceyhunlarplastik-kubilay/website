"use client";

import { useParams } from "next/navigation";
import { useProducts } from "@/hooks/products/useProduct";

export default function CategoryProductsPage() {
  const params = useParams();
  const categoryId = params.categoryId as string;

  const { data, isLoading, error } = useProducts({
    categoryId,
  });

  console.log(data);

  if (isLoading) return <div>Yükleniyor...</div>;
  if (error) return <div>Hata oluştu</div>;
  if (!data?.items?.length)
    return <div>Bu kategoriye ait ürün bulunamadı.</div>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {data.items.map((p) => (
        <div key={p.productKey} className="border p-4 rounded">
          <div className="font-medium">{p.name}</div>
          <div>Seri: {p.seriesNumber}</div>
          <div>Variant: {p.variantCount}</div>
        </div>
      ))}
    </div>
  );
}
