import { NextResponse, NextRequest } from "next/server";

// This function can be marked `async` if using `await` inside
export function proxy(request: NextRequest) {
  // check the route is private or not
  const pathname = request.nextUrl.pathname;
  const isPrivate = ["/donor", "/recipient", "/admin"].some((path) =>
    pathname.startsWith(path)
  );
  const token = request.cookies.get("token")?.value;

  // if the route is private and token is not present, redirect to home page
  if (isPrivate && !token) {
    return NextResponse.redirect(new URL("/?formType=login", request.url));
  }

  // if the route is public and token is present, redirect to role based dashboard
  const role = request.cookies.get("role")?.value;
  if (!isPrivate && token) {
    return NextResponse.redirect(new URL(`/${role}/dashboard`, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};