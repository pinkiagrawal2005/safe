
import { NextRequest, NextResponse } from "next/server";

const API_URL =
  process.env.NEST_API_URL || "http://localhost:3001";

async function proxy(request: NextRequest) {
  try {
    const token = request.cookies.get("access_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized: access token missing" },
        { status: 401 },
      );
    }

    const method = request.method;
    const hasBody = method === "POST" || method === "PATCH";
    const body = hasBody ? await request.text() : undefined;

    const response = await fetch(`${API_URL}/interviews`, {
      method,
      headers: {
        Authorization: `Bearer ${token}`,
        ...(hasBody ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body } : {}),
      cache: "no-store",
    });

    const responseText = await response.text();

    let data: unknown;

    try {
      data = responseText ? JSON.parse(responseText) : {};
    } catch {
      data = {
        message: responseText || "Invalid response from backend",
      };
    }

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Interviews API Proxy Error:", error);

    return NextResponse.json(
      { message: "Unable to connect to the backend" },
      { status: 500 },
    );
  }
}

export async function GET(request: NextRequest) {
  return proxy(request);
}

export async function POST(request: NextRequest) {
  return proxy(request);
}

export async function PATCH(request: NextRequest) {
  return proxy(request);
}
