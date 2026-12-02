import { NextRequest, NextResponse } from "next/server"

const backendUrl = process.env.BACKEND_URL ?? "http://localhost:2001"

async function proxyShopRequest(request: NextRequest, method: "GET" | "POST") {
  try {
    const backendResponse = await fetch(
      new URL(method === "GET" ? "/shops/getshop" : "/shops/newshop", backendUrl),
      {
        method,
        headers: {
          cookie: request.headers.get("cookie") ?? "",
          ...(method === "POST" ? { "content-type": "application/json" } : {}),
        },
        ...(method === "POST" ? { body: await request.text() } : {}),
        cache: "no-store",
        redirect: "manual",
      },
    )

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
    return NextResponse.json(
      { error: "Could not reach the shops service" },
      { status: 502 },
    )
  }
}

export async function GET(request: NextRequest) {
  return proxyShopRequest(request, "GET")
}

export async function POST(request: NextRequest) {
  return proxyShopRequest(request, "POST")
}
