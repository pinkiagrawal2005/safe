
import { NextRequest, NextResponse } from "next/server";

const API_URL =
  process.env.NEST_API_URL || "http://localhost:3001";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const response = await fetch(`${API_URL}/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
      cache: "no-store",
    });

    const data = await response.json();

    if (!response.ok) {
      return NextResponse.json(data, {
        status: response.status,
      });
    }

    if (!data.access_token) {
      return NextResponse.json(
        { message: "Access token missing from backend response" },
        { status: 502 },
      );
    }

    const result = NextResponse.json({
      message: data.message,
      user: data.user,
    });

    result.cookies.set("access_token", data.access_token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24,
    });

    return result;
  } catch (error) {
    console.error("Login proxy error:", error);

    return NextResponse.json(
      { message: "Unable to connect to the backend" },
      { status: 500 },
    );
  }
}
