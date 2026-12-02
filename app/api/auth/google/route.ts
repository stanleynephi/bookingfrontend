import { NextResponse } from "next/server"

const backendUrl = process.env.BACKEND_URL ?? "http://localhost:2001"

export async function GET() {
  try {
    const backendResponse = await fetch(new URL("/auth/google", backendUrl), {
      redirect: "manual",
      cache: "no-store",
    })

    const location = backendResponse.headers.get("location")

    if (
      backendResponse.status >= 300 &&
      backendResponse.status < 400 &&
      location
    ) {
      const redirectUrl = new URL(location, backendUrl)
      const response = NextResponse.redirect(
        redirectUrl,
        backendResponse.status,
      )

      // Keep OAuth state cookies set by the backend on the browser.
      const cookies = backendResponse.headers.getSetCookie()
      for (const cookie of cookies) {
        response.headers.append("set-cookie", cookie)
      }

      //check if the session cookie recieved the account type
      console.log("response cookies", response.headers.get("set-cookie"))

      return response
    }

    return new NextResponse("The backend did not start Google sign-in.", {
      status: backendResponse.ok ? 502 : backendResponse.status,
    })
  } catch {
    return new NextResponse("Could not reach the authentication server.", {
      status: 502,
    })
  }
}
