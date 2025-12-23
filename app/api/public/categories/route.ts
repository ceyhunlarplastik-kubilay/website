import { NextResponse } from "next/server";
import axios from "axios";

const BACKEND_URL = process.env.BACKEND_API_URL || "http://localhost:3000";

export async function GET() {
    const res = await axios.get(`${BACKEND_URL}/category`);
    return NextResponse.json(res.data);
}
