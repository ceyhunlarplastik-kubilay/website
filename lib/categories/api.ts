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
        description: category.description,
        createdAt: category.createdAt,
        updatedAt: category.updatedAt,
    }));
}

export async function fetchCategoryById(id: string): Promise<Category> {
    const res = await api.get<GetCategoryResponse>(`/public/category/${id}`);

    console.log("Resssss: ", res);

    return {
        _id: res.data.data._id,
        code: res.data.data.code,
        name: res.data.data.name,
        description: res.data.data.description,
        createdAt: res.data.data.createdAt,
        updatedAt: res.data.data.updatedAt,
    };
}
