import { NextResponse } from "next/server";
import axios from "axios";
import { NextRequest } from "next/server";

const BACKEND_URL = process.env.BACKEND_API_URL || "http://localhost:3000";

export async function GET(request: NextRequest) {
    const url = new URL(request.url);
    const page = Number(url.searchParams.get("page")) || 1;
    const limit = Number(url.searchParams.get("limit")) || 20;
    const categoryId = url.searchParams.get("categoryId");
    const res = await axios.get(`${BACKEND_URL}/products`, {
        params: {
            page,
            limit,
            categoryId,
        }
    });
    return NextResponse.json(res.data);
}