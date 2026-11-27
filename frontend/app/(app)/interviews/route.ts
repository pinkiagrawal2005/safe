
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEST_API_URL || "http://localhost:3001";

async function forwardRequest(
  request: NextRequest,
  method: "GET" | "POST",
) {
  try {
    const token = request.cookies.get("access_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 },
      );
    }

    const body = method === "POST" ? await request.json() : undefined;

    const response = await fetch(`${API_URL}/interviews`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      cache: "no-store",
    });

    const data = await response.json();

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch {
    return NextResponse.json(
      { message: "Unable to connect to the backend" },
      { status: 500 },
    );
  }
}

export async function GET(request: NextRequest) {
  return forwardRequest(request, "GET");
}

export async function POST(request: NextRequest) {
  return forwardRequest(request, "POST");
}
