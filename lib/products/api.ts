import { api } from "@/lib/http/api";

export type Product = {
    categoryId: string;
    name: string;
    seriesNumber: string;
    variantCount: number;
    productKey: string;
    supplierCount: number;
    productKeyParts: number[];

    code: number;
    description?: string;
    createdAt: string;
    updatedAt: string;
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

export async function fetchProducts({
    categoryId,
    page,
    limit,
}: {
    categoryId?: string;
    page?: number;
    limit?: number;
}): Promise<Product[]> {
    const res = await api.get<ListProductsResponse>("/public/products", {
        params: {
            categoryId,
            page,
            limit,
        }
    });

    return res.data.data.items.map((product) => ({
        categoryId: product.categoryId,
        code: Number(product.code),
        name: product.name,
        seriesNumber: product.seriesNumber,
        variantCount: Number(product.variantCount),
        productKey: product.productKey,
        supplierCount: Number(product.supplierCount),
        productKeyParts: product.productKeyParts,
        description: product.description,
        createdAt: product.createdAt,
        updatedAt: product.updatedAt,
    }));
}
