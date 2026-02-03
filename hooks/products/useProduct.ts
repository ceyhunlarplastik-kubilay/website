import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from "@/lib/products/api";
import type { ProductListQuery } from "@/lib/products/types";

/* export function useProducts({
    categoryId,
    page = 1,
    limit = 20,
}: {
    categoryId?: string;
    page?: number;
    limit?: number;
}) {
    return useQuery({
        queryKey: ["products", { categoryId, page, limit }],
        queryFn: () => fetchProducts({ categoryId, page, limit }),
        enabled: !!categoryId, // kategori seçilmeden istek atılmasın
        staleTime: 60 * 1000,
    });
} */

export function useProducts(query: ProductListQuery) {
    return useQuery({
        queryKey: ["products", query],
        queryFn: () => fetchProducts(query),
        enabled: !!query.categoryId, // category olmadan fetch yok
        staleTime: 60 * 1000,
    });
}

