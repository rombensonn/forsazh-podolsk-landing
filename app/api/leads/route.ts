import { NextRequest, NextResponse } from "next/server";
import { leadFormSchema } from "@/lib/schemas";
import { prisma } from "@/lib/prisma";
import { rateLimit } from "@/lib/rate-limit";
import { notifyLead } from "@/lib/notifications";

export const runtime = "nodejs";

const MIN_FORM_TIME_MS = 2500;
const MAX_FORM_TIME_MS = 2 * 60 * 60 * 1000;

function getClientIp(request: NextRequest) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const realIp = request.headers.get("x-real-ip");

  return forwardedFor?.split(",")[0]?.trim() || realIp || "unknown";
}

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "Не удалось прочитать заявку. Попробуйте еще раз." },
      { status: 400 }
    );
  }

  const parsed = leadFormSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      {
        message: "Проверьте поля формы.",
        issues: parsed.error.flatten().fieldErrors
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  if (data.company?.trim()) {
    return NextResponse.json(
      { message: "Заявка отправлена. С вами свяжутся для уточнения деталей." },
      { status: 200 }
    );
  }

  const formAgeMs = Date.now() - data.formStartedAt;

  if (formAgeMs < MIN_FORM_TIME_MS || formAgeMs > MAX_FORM_TIME_MS) {
    return NextResponse.json(
      { message: "Попробуйте отправить форму еще раз через несколько секунд." },
      { status: 429 }
    );
  }

  const ip = getClientIp(request);
  const limited = rateLimit(ip);

  if (!limited.ok) {
    return NextResponse.json(
      { message: "Слишком много заявок подряд. Попробуйте позже или позвоните нам." },
      { status: 429 }
    );
  }

  const lead = await prisma.lead.create({
    data: {
      name: data.name,
      phone: data.phone,
      car: data.car,
      service: data.service,
      problem: data.problem,
      preferredTime: data.preferredTime,
      contactMethod: data.contactMethod,
      ip,
      userAgent: request.headers.get("user-agent"),
      personalDataConsent: data.personalDataConsent,
      policyConsent: data.policyConsent
    }
  });

  await notifyLead(lead);

  return NextResponse.json({
    message: "Заявка отправлена. С вами свяжутся для уточнения деталей."
  });
}
