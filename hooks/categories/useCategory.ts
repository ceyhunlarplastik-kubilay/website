import { useQuery } from '@tanstack/react-query';
import { fetchCategories } from "@/lib/categories/api";

export function useCategories() {
    return useQuery({
        queryKey: ["categories"],
        queryFn: fetchCategories,
        staleTime: 60 * 1000,
        retry: 1,
    });
}
