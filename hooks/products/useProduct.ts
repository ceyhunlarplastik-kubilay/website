import { useQuery } from '@tanstack/react-query';
import { fetchProducts } from "@/lib/products/api";

export function useProducts({
    categoryId,
    page,
    limit,
}: {
    categoryId?: string;
    page?: number;
    limit?: number;
}) {
    return useQuery({
        queryKey: ["products", categoryId],
        queryFn: () => fetchProducts({ categoryId, page, limit }),
        staleTime: 60 * 1000,
        retry: 1,
    });
}
