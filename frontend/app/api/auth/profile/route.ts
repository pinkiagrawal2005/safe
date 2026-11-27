
import { NextRequest, NextResponse } from "next/server";

const API_URL = process.env.NEST_API_URL || "http://localhost:3001";

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get("access_token")?.value;

    if (!token) {
      return NextResponse.json(
        { message: "Unauthorized" },
        { status: 401 },
      );
    }

    const response = await fetch(`${API_URL}/auth/profile`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      const result = NextResponse.json(data, {
        status: response.status,
      });

      if (response.status === 401) {
        result.cookies.delete("access_token");
      }

      return result;
    }

    return NextResponse.json(data);
  } catch {
    return NextResponse.json(
      { message: "Unable to connect to the backend" },
      { status: 500 },
    );
  }
}
