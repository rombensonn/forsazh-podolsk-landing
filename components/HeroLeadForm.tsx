"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { serviceOptions } from "@/lib/business";
import { leadFormSchema, type LeadFormInput } from "@/lib/schemas";

const fieldClass =
  "min-h-11 w-full rounded-[3px] border border-white/[0.12] bg-slate-950/70 px-3 py-2.5 text-sm font-semibold text-white outline-none transition placeholder:text-slate-500 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/20";

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-1.5 text-xs font-semibold text-brand-100">{message}</p>;
}

export function HeroLeadForm() {
  const [serverMessage, setServerMessage] = useState("");
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors, isSubmitting }
  } = useForm<LeadFormInput>({
    resolver: zodResolver(leadFormSchema),
    defaultValues: {
      name: "",
      phone: "",
      car: "",
      service: "Диагностика",
      problem: "",
      preferredTime: "",
      contactMethod: "Звонок",
      personalDataConsent: false,
      policyConsent: false,
      company: "",
      formStartedAt: 1
    }
  });

  useEffect(() => {
    setValue("formStartedAt", Date.now());
  }, [setValue]);

  async function onSubmit(values: LeadFormInput) {
    setServerMessage("");
    setServerError("");

    const response = await fetch("/api/leads", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values)
    });

    const result = (await response.json().catch(() => null)) as { message?: string } | null;

    if (!response.ok) {
      setServerError(result?.message ?? "Не удалось отправить заявку. Попробуйте позже.");
      return;
    }

    setServerMessage(
      result?.message ?? "Заявка отправлена. С вами свяжутся для уточнения деталей."
    );

    // eslint-disable-next-line react-hooks/purity
    const freshStartedAt = Date.now();

    reset({
      name: "",
      phone: "",
      car: "",
      service: "Диагностика",
      problem: "",
      preferredTime: "",
      contactMethod: "Звонок",
      personalDataConsent: false,
      policyConsent: false,
      company: "",
      formStartedAt: freshStartedAt
    });
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="hero-company">Компания</label>
        <input
          id="hero-company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>
      <input type="hidden" value="Звонок" {...register("contactMethod")} />
      <input type="hidden" {...register("formStartedAt", { valueAsNumber: true })} />

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-slate-300" htmlFor="hero-name">
            Имя
          </label>
          <input
            id="hero-name"
            className={fieldClass}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-slate-300" htmlFor="hero-phone">
            Телефон
          </label>
          <input
            id="hero-phone"
            className={fieldClass}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+7"
            aria-invalid={Boolean(errors.phone)}
            {...register("phone")}
          />
          <FieldError message={errors.phone?.message} />
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-slate-300" htmlFor="hero-service">
            Услуга
          </label>
          <select
            id="hero-service"
            className={fieldClass}
            aria-invalid={Boolean(errors.service)}
            {...register("service")}
          >
            {serviceOptions.map((service) => (
              <option key={service} value={service}>
                {service}
              </option>
            ))}
          </select>
          <FieldError message={errors.service?.message} />
        </div>
        <div>
          <label className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-slate-300" htmlFor="hero-time">
            Время
          </label>
          <input
            id="hero-time"
            className={fieldClass}
            placeholder="Сегодня после 16:00"
            aria-invalid={Boolean(errors.preferredTime)}
            {...register("preferredTime")}
          />
          <FieldError message={errors.preferredTime?.message} />
        </div>
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-slate-300" htmlFor="hero-car">
          Автомобиль
        </label>
        <input
          id="hero-car"
          className={fieldClass}
          placeholder="Марка, модель, год"
          aria-invalid={Boolean(errors.car)}
          {...register("car")}
        />
        <FieldError message={errors.car?.message} />
      </div>

      <div>
        <label className="mb-1.5 block text-xs font-black uppercase tracking-[0.14em] text-slate-300" htmlFor="hero-problem">
          Что случилось
        </label>
        <textarea
          id="hero-problem"
          className={`${fieldClass} min-h-20 resize-y`}
          placeholder="Коротко опишите задачу"
          aria-invalid={Boolean(errors.problem)}
          {...register("problem")}
        />
        <FieldError message={errors.problem?.message} />
      </div>

      <div className="space-y-2 border-y border-white/10 py-3">
        <label className="flex gap-2 text-xs font-medium leading-5 text-slate-300">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-slate-950 text-brand-600 focus:ring-brand-500"
            {...register("personalDataConsent")}
          />
          <span>
            Даю согласие на{" "}
            <a className="font-bold text-white underline" href="/consent">
              обработку персональных данных
            </a>
          </span>
        </label>
        <FieldError message={errors.personalDataConsent?.message} />

        <label className="flex gap-2 text-xs font-medium leading-5 text-slate-300">
          <input
            type="checkbox"
            className="mt-0.5 h-4 w-4 rounded border-white/20 bg-slate-950 text-brand-600 focus:ring-brand-500"
            {...register("policyConsent")}
          />
          <span>
            Ознакомлен с{" "}
            <a className="font-bold text-white underline" href="/privacy">
              политикой обработки данных
            </a>
          </span>
        </label>
        <FieldError message={errors.policyConsent?.message} />
      </div>

      {serverError ? (
        <div className="rounded-[3px] border border-brand-500/35 bg-brand-500/10 px-3 py-2 text-sm font-semibold text-brand-50">
          {serverError}
        </div>
      ) : null}

      {serverMessage ? (
        <div className="flex items-start gap-2 rounded-[3px] border border-emerald-400/30 bg-emerald-400/10 px-3 py-2 text-sm font-semibold text-emerald-50">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0" />
          <span>{serverMessage}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[3px] bg-brand-600 px-5 text-sm font-black uppercase tracking-[0.08em] text-white shadow-glow transition hover:bg-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/35 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
        ) : (
          <Send aria-hidden="true" className="h-5 w-5" />
        )}
        Оставить заявку
      </button>
    </form>
  );
}
