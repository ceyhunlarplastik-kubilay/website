import { api } from "@/lib/http/api";
import type { ProductListQuery } from "@/lib/products/types";

export type Product = {
    name: string;
    slug: string;
    description: string;
    categoryId: string;
    seriesNumber: string;
    mainImage?: {
        url: string;
    };
    variantCount: number;
    productKey: string;
    supplierCount: number;
    productKeyParts: number[];
};

type ListProductsResponse = {
    success: boolean;
    message: string;
    data: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        items: Product[];
    };
};

export async function fetchProducts(params: ProductListQuery) {
    const res = await api.get<ListProductsResponse>("/public/products", { params });

    console.log("[LIB/products] Frontend Data:", res.data.data);

    return res.data.data;
}
