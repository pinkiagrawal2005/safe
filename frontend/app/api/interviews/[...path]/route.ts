
import { NextRequest, NextResponse } from "next/server";

const API_URL =
  process.env.NEST_API_URL || "http://localhost:3001";

type RouteContext = {
  params: Promise<{ path: string[] }>;
};

async function proxy(
  request: NextRequest,
  context: RouteContext,
) {
  try {
    // Get JWT token from HttpOnly cookie
    const token = request.cookies.get("access_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 },
      );
    }

    // Get nested API path
    const { path } = await context.params;
    const endpoint = path.map(encodeURIComponent).join("/");

    const method = request.method;
    const hasBody = method === "POST" || method === "PATCH";

    const body = hasBody ? await request.text() : undefined;

    // Forward request to NestJS backend
    const response = await fetch(
      `${API_URL}/interviews/${endpoint}`,
      {
        method,
        headers: {
          Authorization: `Bearer ${token}`,
          ...(hasBody
            ? { "Content-Type": "application/json" }
            : {}),
        },
        ...(body ? { body } : {}),
        cache: "no-store",
      },
    );

    const data = await response.json().catch(() => ({}));

    return NextResponse.json(data, {
      status: response.status,
    });
  } catch (error) {
    console.error("Interview API Proxy Error:", error);

    return NextResponse.json(
      { message: "Unable to connect to the backend" },
      { status: 500 },
    );
  }
}

export async function GET(
  request: NextRequest,
  context: RouteContext,
) {
  return proxy(request, context);
}

export async function POST(
  request: NextRequest,
  context: RouteContext,
) {
  return proxy(request, context);
}

export async function PATCH(
  request: NextRequest,
  context: RouteContext,
) {
  return proxy(request, context);
}
