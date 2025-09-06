// import { NextResponse } from "next/server";

// export function middleware(request) {
//   const path = request.nextUrl.pathname;

//   console.log("path===>",path)

//   const isPublicPath =
//     path === "/blog" || path === "/signup" || path === "/enquiry";

//   console.log("path===>",isPublicPath)

//   const token = request.cookies.get("accessToken")?.value || "";

//   console.log("token=========",token)

//   if (isPublicPath && token) {
//     return NextResponse.redirect(new URL("/", request.nextUrl));
//   }

//   if (!isPublicPath && !token) {
//     return NextResponse.redirect(new URL("/login", request.nextUrl));
//   }
// }

// // See "Matching Paths" below to learn more
// export const config = {
//   matcher: ["/", "/profile", "/login", "/signup", "/verifyemail", "/blog", "/enquiry"],
// };

// middleware.js
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

export function middleware(request) {
  const path = request.nextUrl.pathname;
  const token = request.cookies.get("accessToken")?.value;

  const publicPaths = ["/", "/login", "/signup", "/blog", "/enquiry"];
  const adminPaths = ["/add-blog", "/dashboard"];

  if (publicPaths.includes(path)) {
    return NextResponse.next();
  }

  // if (publicPaths && token) {
  //   return NextResponse.redirect(new URL("/", request.nextUrl));
  // }

  if (!token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  const decoded = jwt.decode(token);
  if (!decoded) {
    return NextResponse.redirect(new URL("/login", request.url));
  }



  // Restrict admin-only routes
  if (adminPaths.includes(path) && decoded.role !== "admin") {
    return NextResponse.redirect(new URL("/unauthorized", request.url));
  }
 

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/add-blog",
    "/dashboard",
    "/login",
    "/signup",
    "/enquiry",
    "/blog",
  ],
};
