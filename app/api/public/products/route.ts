import { NextResponse } from "next/server";
import axios from "axios";
import { NextRequest } from "next/server";

const BACKEND_URL = process.env.BACKEND_API_URL || "http://localhost:3000";

export async function GET(request: NextRequest) {
    try {
        const url = new URL(request.url);
        const page = Number(url.searchParams.get("page")) || 1;
        const limit = Number(url.searchParams.get("limit")) || 20;
        const categoryId = url.searchParams.get("categoryId");

        console.log(`[API/products] Fetching products for categoryId: ${categoryId}`);

        const res = await axios.get(`${BACKEND_URL}/products`, {
            params: {
                page,
                limit,
                categoryId,
            }
        });

        console.log("[API/products] Backend Response Status:", res.status);
        // console.log("[API/products] Backend Response Data:", JSON.stringify(res.data, null, 2));

        return NextResponse.json(res.data);
    } catch (error: any) {
        console.error("[API/products] Error fetching products:", error.message);
        if (error.response) {
            console.error("[API/products] Backend Error Status:", error.response.status);
            console.error("[API/products] Backend Error Data:", error.response.data);
            return NextResponse.json(error.response.data, { status: error.response.status });
        }
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}