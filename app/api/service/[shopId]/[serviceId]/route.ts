import { NextRequest, NextResponse } from "next/server"

const backendUrl = process.env.BACKEND_URL ?? "http://localhost:2001"
type RouteContext = { params: Promise<{ shopId: string; serviceId: string }> }

export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { shopId, serviceId } = await context.params
    const backendResponse = await fetch(
      new URL(
        `/shops/${encodeURIComponent(shopId)}/services/${encodeURIComponent(serviceId)}`,
        backendUrl,
      ),
      {
        method: "DELETE",
        headers: { cookie: request.headers.get("cookie") ?? "" },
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
      { error: "Could not reach the services service" },
      { status: 502 },
    )
  }
}
