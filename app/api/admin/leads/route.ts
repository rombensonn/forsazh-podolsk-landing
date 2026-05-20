import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { isAdminAuthenticated } from "@/lib/admin-auth";
import { leadStatusSchema } from "@/lib/schemas";

export const runtime = "nodejs";

const updateStatusSchema = z.object({
  id: z.string().min(1),
  status: leadStatusSchema
});

export async function GET() {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Требуется авторизация." }, { status: 401 });
  }

  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    take: 200
  });

  return NextResponse.json({ leads });
}

export async function PATCH(request: NextRequest) {
  if (!(await isAdminAuthenticated())) {
    return NextResponse.json({ message: "Требуется авторизация." }, { status: 401 });
  }

  const body = await request.json().catch(() => null);
  const parsed = updateStatusSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ message: "Некорректный статус." }, { status: 400 });
  }

  const lead = await prisma.lead.update({
    where: { id: parsed.data.id },
    data: { status: parsed.data.status }
  });

  return NextResponse.json({ lead });
}
