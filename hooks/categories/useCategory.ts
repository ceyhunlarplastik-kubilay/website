import { useQuery } from '@tanstack/react-query';
import { fetchCategories, fetchCategoryById, fetchCategoryBySlug } from "@/lib/categories/api";

export function useCategories() {
    return useQuery({
        queryKey: ["categories"],
        queryFn: fetchCategories,
        staleTime: 60 * 1000,
        /* staleTime: Infinity, // Data is considered fresh indefinitely
        gcTime: 1000 * 60 * 60 * 24, // Keep in cache for 24 hours
        refetchOnWindowFocus: false,
        refetchOnMount: false, */
        retry: 1,
    });
}

export function useCategory(id: string) {
    return useQuery({
        queryKey: ["category", id],
        queryFn: () => fetchCategoryById(id),
        enabled: !!id, // id gelmeden çalışmasın
    });
}

export function useCategorySlug(slug: string) {
    return useQuery({
        queryKey: ["category", slug],
        queryFn: () => fetchCategoryBySlug(slug),
        enabled: !!slug, // slug gelmeden çalışmasın
    });
}
