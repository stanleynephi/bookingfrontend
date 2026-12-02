import { NextRequest, NextResponse } from "next/server"

const backendUrl = process.env.BACKEND_URL ?? "http://localhost:2001"

export async function GET(request: NextRequest) {
  try {
    const backendResponse = await fetch(new URL("/auth/session", backendUrl), {
      headers: { cookie: request.headers.get("cookie") ?? "" },
      cache: "no-store",
      redirect: "manual",
    })

    if (backendResponse.status === 401 || backendResponse.status === 403) {
      const response = NextResponse.json(
        { authenticated: false },
        { status: 401, headers: { "cache-control": "no-store" } },
      )
      for (const cookie of backendResponse.headers.getSetCookie()) {
        response.headers.append("set-cookie", cookie)
      }

      return response
    }

    if (!backendResponse.ok) {
      return NextResponse.json(
        { error: "Could not check session" },
        { status: 502 },
      )
    }

    const response = NextResponse.json(
      { authenticated: true },
      { headers: { "cache-control": "no-store" } },
    )

    for (const cookie of backendResponse.headers.getSetCookie()) {
      response.headers.append("set-cookie", cookie)
    }

    return response
  } catch {
    return NextResponse.json(
      { error: "Authentication service unavailable" },
      { status: 502 },
    )
  }
}
