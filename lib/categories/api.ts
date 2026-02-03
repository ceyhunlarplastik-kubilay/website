import { api } from "@/lib/http/api";

export type Category = {
    _id: string;
    code: number;
    name: string;
    slug: string;
    description?: string;
    createdAt: string;
    updatedAt: string;
};

type ListCategoriesResponse = {
    success: boolean;
    message: string;
    data: Category[];
};

type GetCategoryResponse = {
    success: boolean;
    message: string;
    data: Category;
};

export async function fetchCategories(): Promise<Category[]> {
    const res = await api.get<ListCategoriesResponse>("/public/categories");

    return res.data.data.map((category) => ({
        _id: category._id,
        code: category.code,
        name: category.name,
        slug: category.slug,
        description: category.description,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
    }));
}

export async function fetchCategoryById(id: string): Promise<Category> {
    const res = await api.get<GetCategoryResponse>(`/public/category/${id}`);

    return {
        _id: res.data.data._id,
        code: res.data.data.code,
        name: res.data.data.name,
        slug: res.data.data.slug,
        description: res.data.data.description,
        createdAt: res.data.data.createdAt,
        updatedAt: res.data.data.updatedAt,
    };
}

export async function fetchCategoryBySlug(slug: string): Promise<Category> {
    const res = await api.get<GetCategoryResponse>(`/public/category/${slug}`);

    return {
        _id: res.data.data._id,
        code: res.data.data.code,
        name: res.data.data.name,
        slug: res.data.data.slug,
        description: res.data.data.description,
        createdAt: res.data.data.createdAt,
        updatedAt: res.data.data.updatedAt,
    };
}
