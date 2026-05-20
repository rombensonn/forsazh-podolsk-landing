import type { Lead } from "@prisma/client";
import nodemailer from "nodemailer";
import { business } from "@/lib/business";
import { leadStatusLabels } from "@/lib/schemas";

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatLeadText(lead: Lead) {
  return [
    `Новая заявка с сайта ${business.name}`,
    "",
    `Имя: ${lead.name}`,
    `Телефон: ${lead.phone}`,
    `Автомобиль: ${lead.car}`,
    `Услуга: ${lead.service}`,
    `Удобное время: ${lead.preferredTime}`,
    `Связь: ${lead.contactMethod}`,
    `Статус: ${leadStatusLabels[lead.status as keyof typeof leadStatusLabels] ?? lead.status}`,
    "",
    `Комментарий: ${lead.problem}`
  ].join("\n");
}

function formatLeadHtml(lead: Lead) {
  const rows = [
    ["Имя", lead.name],
    ["Телефон", lead.phone],
    ["Автомобиль", lead.car],
    ["Услуга", lead.service],
    ["Удобное время", lead.preferredTime],
    ["Связь", lead.contactMethod],
    ["Комментарий", lead.problem]
  ];

  return `
    <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
      <h2 style="margin: 0 0 16px;">Новая заявка с сайта ${escapeHtml(business.name)}</h2>
      <table cellpadding="8" cellspacing="0" style="border-collapse: collapse;">
        ${rows
          .map(
            ([label, value]) => `
              <tr>
                <td style="border: 1px solid #e5e7eb; font-weight: 700;">${escapeHtml(label)}</td>
                <td style="border: 1px solid #e5e7eb;">${escapeHtml(value)}</td>
              </tr>
            `
          )
          .join("")}
      </table>
    </div>
  `;
}

async function sendTelegram(lead: Lead) {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    return;
  }

  const response = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: formatLeadText(lead),
      disable_web_page_preview: true
    })
  });

  if (!response.ok) {
    throw new Error(`Telegram notification failed: ${response.status}`);
  }
}

async function sendEmail(lead: Lead) {
  const host = process.env.SMTP_HOST?.trim();
  const port = Number(process.env.SMTP_PORT);
  const user = process.env.SMTP_USER?.trim();
  const pass = process.env.SMTP_PASS?.trim();
  const to = process.env.LEADS_NOTIFY_EMAIL?.trim();

  if (!host || !port || !user || !pass || !to) {
    return;
  }

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: {
      user,
      pass
    }
  });

  await transporter.sendMail({
    from: `"${business.name}" <${user}>`,
    to,
    subject: `Новая заявка: ${lead.service}`,
    text: formatLeadText(lead),
    html: formatLeadHtml(lead)
  });
}

export async function notifyLead(lead: Lead) {
  const results = await Promise.allSettled([sendTelegram(lead), sendEmail(lead)]);

  for (const result of results) {
    if (result.status === "rejected") {
      console.error(result.reason);
    }
  }
}
