"use client";

import { useParams } from "next/navigation";
import { useCategory } from "@/hooks/categories/useCategory";

export default function CategoryPage() {
  const { id } = useParams<{ id: string }>();

  const { data, isLoading, error } = useCategory(id);

  console.log(data);

  if (isLoading) {
    return <div className="text-muted-foreground">Yükleniyor...</div>;
  }

  if (error) {
    return <div className="text-red-600">Bir hata oluştu.</div>;
  }

  if (!data) {
    return <div className="text-muted-foreground">Kategori bulunamadı.</div>;
  }

  return (
    <div className="max-w-5xl mx-auto py-12 px-4">
      <h1 className="text-3xl font-bold mb-4">{data.name}</h1>

      <p className="text-muted-foreground mb-6">
        {data.description || "Bu kategori için açıklama bulunmamaktadır."}
      </p>

      {/* Buraya ürünler, alt kategoriler vs eklenebilir */}
    </div>
  );
}
