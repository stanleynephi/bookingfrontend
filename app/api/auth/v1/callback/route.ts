import { NextRequest, NextResponse } from "next/server"

const backendUrl = process.env.BACKEND_URL ?? "http://localhost:2001"

export async function GET(request: NextRequest) {
  try {
    const callbackUrl = new URL("/auth/v1/callback", backendUrl)
    callbackUrl.search = request.nextUrl.search

    const backendResponse = await fetch(callbackUrl, {
      method: "GET",
      headers: {
        cookie: request.headers.get("cookie") ?? "",
      },
      redirect: "manual",
      cache: "no-store",
    })

    const location = backendResponse.headers.get("location")
    if (
      backendResponse.status >= 300 &&
      backendResponse.status < 400 &&
      location
    ) {
      const response = NextResponse.redirect(
        new URL(location, backendUrl),
        backendResponse.status,
      )
      for (const cookie of backendResponse.headers.getSetCookie()) {
        response.headers.append("set-cookie", cookie)
      }
      return response
    }

    const response = new NextResponse(backendResponse.body, {
      status: backendResponse.status,
      headers: {
        "content-type":
          backendResponse.headers.get("content-type") ?? "text/plain",
      },
    })
    for (const cookie of backendResponse.headers.getSetCookie()) {
      response.headers.append("set-cookie", cookie)
    }
    return response
  } catch {
    return new NextResponse("Could not reach the authentication server.", {
      status: 502,
    })
  }
}
