// middleware.js
import { NextResponse } from "next/server";

export async function middleware(req) {
  const url = req.nextUrl.clone();
  const { pathname } = url;
  const envSecretKey = process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY;

  // Local/dev: allow admin pages even if NEXT_PUBLIC_ADMIN_SECRET_KEY isn't configured.
  // This prevents redirects that make it look like the admin routes don't exist.
  if (!envSecretKey) {
    if (process.env.NODE_ENV === "development") {
      return NextResponse.next();
    }
    return NextResponse.redirect(new URL("/", req.url));
  }

  // Extract key from the URL
  const match = pathname.match(/^\/sysopdmin\/([a-zA-Z0-9-]+)(\/.*)?$/);
  if (!match) {
    return NextResponse.redirect(new URL("/login", req.url));
  }

  // eslint-disable-next-line no-unused-vars
  const [_, key] = match;

  // Validate the extracted key with the environment secret key
  if (key !== envSecretKey) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/sysopdmin/:key*",
};
