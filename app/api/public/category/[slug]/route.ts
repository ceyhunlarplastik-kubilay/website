import { NextRequest, NextResponse } from "next/server";

const BACKEND_URL = process.env.BACKEND_API_URL || "http://localhost:3000";

export async function GET(
    req: NextRequest,
    props: { params: Promise<{ slug: string }> }
) {
    try {
        const params = await props.params;
        const { slug } = params;

        console.log(`[API] Fetching category details for slug: ${slug}`);
        const targetUrl = `${BACKEND_URL}/category/${slug}`;
        console.log(`[API] Target URL: ${targetUrl}`);

        const res = await fetch(targetUrl, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
        });

        if (!res.ok) {
            console.error(`[API] Backend returned status: ${res.status}`);
            return NextResponse.json(
                { success: false, message: `Backend error: ${res.status}` },
                { status: res.status }
            );
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error) {
        console.error("[API] Error fetching category:", error);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
