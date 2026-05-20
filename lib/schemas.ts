import { z } from "zod";
import { contactMethods, serviceOptions } from "@/lib/business";

export const leadFormSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Укажите имя")
      .max(80, "Имя слишком длинное"),
    phone: z
      .string()
      .trim()
      .min(7, "Укажите телефон")
      .max(30, "Телефон слишком длинный")
      .regex(/^[0-9+\s()\-]+$/, "Проверьте формат телефона"),
    car: z
      .string()
      .trim()
      .min(2, "Укажите марку и модель")
      .max(120, "Название автомобиля слишком длинное"),
    service: z.enum(serviceOptions, {
      message: "Выберите услугу"
    }),
    problem: z
      .string()
      .trim()
      .min(5, "Опишите задачу хотя бы в двух словах")
      .max(1000, "Описание слишком длинное"),
    preferredTime: z
      .string()
      .trim()
      .min(2, "Укажите удобное время")
      .max(120, "Поле слишком длинное"),
    contactMethod: z.enum(contactMethods, {
      message: "Выберите способ связи"
    }),
    personalDataConsent: z
      .boolean()
      .refine(Boolean, "Нужно согласие на обработку персональных данных"),
    policyConsent: z
      .boolean()
      .refine(Boolean, "Нужно подтвердить ознакомление с политикой"),
    company: z.string().max(200).optional(),
    formStartedAt: z.number().int().positive()
  })
  .strict();

export const leadStatusSchema = z.enum(["NEW", "IN_PROGRESS", "DONE", "REJECTED"]);

export const leadStatusLabels: Record<z.infer<typeof leadStatusSchema>, string> = {
  NEW: "новая",
  IN_PROGRESS: "в работе",
  DONE: "обработана",
  REJECTED: "отказ"
};

export type LeadFormInput = z.infer<typeof leadFormSchema>;
export type LeadStatus = z.infer<typeof leadStatusSchema>;
