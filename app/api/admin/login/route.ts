import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import {
  ADMIN_COOKIE_NAME,
  createAdminToken,
  hasAdminPassword,
  validateAdminPassword
} from "@/lib/admin-auth";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (!hasAdminPassword()) {
    return NextResponse.json(
      { message: "ADMIN_PASSWORD не задан в переменных окружения." },
      { status: 503 }
    );
  }

  const body = (await request.json().catch(() => null)) as { password?: string } | null;
  const password = body?.password ?? "";

  if (!validateAdminPassword(password)) {
    return NextResponse.json({ message: "Неверный пароль." }, { status: 401 });
  }

  const cookieStore = await cookies();

  cookieStore.set(ADMIN_COOKIE_NAME, createAdminToken(), {
    httpOnly: true,
    sameSite: "strict",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 8
  });

  return NextResponse.json({ ok: true });
}
