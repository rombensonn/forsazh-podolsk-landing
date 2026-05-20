import { timingSafeEqual, createHmac } from "crypto";
import { cookies } from "next/headers";

export const ADMIN_COOKIE_NAME = "forsazh_admin_session";

function safeEqual(left: string, right: string) {
  const leftBuffer = Buffer.from(left);
  const rightBuffer = Buffer.from(right);

  if (leftBuffer.length !== rightBuffer.length) {
    return false;
  }

  return timingSafeEqual(leftBuffer, rightBuffer);
}

export function hasAdminPassword() {
  return Boolean(process.env.ADMIN_PASSWORD?.trim());
}

export function validateAdminPassword(password: string) {
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();

  if (!adminPassword) {
    return false;
  }

  return safeEqual(password, adminPassword);
}

export function createAdminToken() {
  const adminPassword = process.env.ADMIN_PASSWORD?.trim();

  if (!adminPassword) {
    return "";
  }

  return createHmac("sha256", adminPassword)
    .update("forsazh-admin-session")
    .digest("hex");
}

export async function isAdminAuthenticated() {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const expectedToken = createAdminToken();

  if (!token || !expectedToken) {
    return false;
  }

  return safeEqual(token, expectedToken);
}
