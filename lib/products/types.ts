export type ProductListQuery = {
    categoryId?: string;
    seriesNumber?: string;
    supplierCode?: string;
    versionCode?: string;
    search?: string;
    page?: number;
    limit?: number;
};