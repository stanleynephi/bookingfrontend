import { NextRequest, NextResponse } from "next/server"

const backendUrl = process.env.BACKEND_URL ?? "http://localhost:2001"

export async function POST(request: NextRequest) {
  if (request.headers.get("origin") !== request.nextUrl.origin) {
    return NextResponse.json({ error: "Invalid request origin" }, { status: 403 })
  }

  try {
    const backendResponse = await fetch(new URL("/owner/logout", backendUrl), {
      method: "POST",
      headers: { cookie: request.headers.get("cookie") ?? "" },
      cache: "no-store",
      redirect: "manual",
    })

    const response = new NextResponse(backendResponse.body, {
      status: backendResponse.status,
      headers: {
        "content-type": backendResponse.headers.get("content-type") ?? "application/json",
        "cache-control": "no-store",
      },
    })

    for (const cookie of backendResponse.headers.getSetCookie()) {
      response.headers.append("set-cookie", cookie)
    }

    return response
  } catch {
    return NextResponse.json({ error: "Authentication service unavailable" }, { status: 502 })
  }
}

