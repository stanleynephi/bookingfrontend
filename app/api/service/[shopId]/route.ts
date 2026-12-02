import { NextRequest, NextResponse } from "next/server"

const backendUrl = process.env.BACKEND_URL ?? "http://localhost:2001"
type RouteContext = { params: Promise<{ shopId: string }> }

async function proxyServiceRequest(
  request: NextRequest,
  context: RouteContext,
  method: "GET" | "POST",
) {
  try {
    const { shopId } = await context.params
    console.log(shopId)
    const encodedShopId = encodeURIComponent(shopId)
    // Keep the frontend page route separate from the backend API route.
    // The backend service query is nested under the shop resource.
    const backendPath =
      method === "GET"
        ? `/service/${encodedShopId}`
        : `/service/${encodedShopId}/newservices`
    const backendResponse = await fetch(new URL(backendPath, backendUrl), {
      method,
      headers: {
        cookie: request.headers.get("cookie") ?? "",
        ...(method === "POST" ? { "content-type": "application/json" } : {}),
      },
      ...(method === "POST" ? { body: await request.text() } : {}),
      cache: "no-store",
      redirect: "manual",
    })

    const response = new NextResponse(backendResponse.body, {
      status: backendResponse.status,
      headers: {
        "content-type":
          backendResponse.headers.get("content-type") ?? "application/json",
        "cache-control": "no-store",
      },
    })
    for (const cookie of backendResponse.headers.getSetCookie()) {
      response.headers.append("set-cookie", cookie)
    }
    return response
  } catch {
    return NextResponse.json(
      { error: "Could not reach the services service" },
      { status: 502 },
    )
  }
}

export async function GET(request: NextRequest, context: RouteContext) {
  return proxyServiceRequest(request, context, "GET")
}

export async function POST(request: NextRequest, context: RouteContext) {
  return proxyServiceRequest(request, context, "POST")
}
