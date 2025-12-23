import { api } from "@/lib/http/api";

export type Category = {
    _id: string;
    code: number;
    name: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
};

type ListCategoriesResponse = {
    success: boolean;
    message: string;
    data: Category[];
};

export async function fetchCategories(): Promise<Category[]> {
    const res = await api.get<ListCategoriesResponse>("/public/categories");

    return res.data.data.map((category) => ({
        _id: category._id,
        code: category.code,
        name: category.name,
        description: category.description,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
    }));
}
