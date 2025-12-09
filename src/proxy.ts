import { NextResponse } from "next/server"

export default function proxy() {
  // Pass-through: allow Next.js to render pages normally
  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)"],
}
