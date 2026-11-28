import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { password } = await req.json();
    const appPassword = process.env.APP_PASSWORD;

    if (!appPassword || password === appPassword) {
      const response = NextResponse.json({ success: true });
      response.cookies.set("ds_auth", appPassword || "authenticated", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 365, // 1 year persistence
        path: "/",
      });
      return response;
    }

    return NextResponse.json({ success: false, error: "Incorrect password" }, { status: 401 });
  } catch {
    return NextResponse.json({ success: false, error: "Invalid request" }, { status: 400 });
  }
}
