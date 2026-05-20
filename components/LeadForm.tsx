"use client";

import { useEffect, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { business, contactMethods, serviceOptions } from "@/lib/business";
import { leadFormSchema, type LeadFormInput } from "@/lib/schemas";

const inputClass =
  "min-h-12 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-slate-950 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

const labelClass = "mb-2 block text-sm font-semibold text-slate-800";

function FieldError({ message }: { message?: string }) {
  if (!message) {
    return null;
  }

  return <p className="mt-2 text-sm font-medium text-red-700">{message}</p>;
}

export function LeadForm() {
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

  useEffect(() => {
    const handler = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      const service = customEvent.detail;

      if (serviceOptions.includes(service as (typeof serviceOptions)[number])) {
        setValue("service", service as LeadFormInput["service"], { shouldDirty: true });
        document.getElementById("request")?.scrollIntoView({ behavior: "smooth" });
      }
    };

    window.addEventListener("forsazh:set-service", handler);

    return () => window.removeEventListener("forsazh:set-service", handler);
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
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)} noValidate>
      <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="company">Компания</label>
        <input
          id="company"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          {...register("company")}
        />
      </div>

      <input type="hidden" {...register("formStartedAt", { valueAsNumber: true })} />

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="name">
            Имя
          </label>
          <input
            id="name"
            className={inputClass}
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
            {...register("name")}
          />
          <FieldError message={errors.name?.message} />
        </div>

        <div>
          <label className={labelClass} htmlFor="phone">
            Телефон
          </label>
          <input
            id="phone"
            className={inputClass}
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

      <div>
        <label className={labelClass} htmlFor="car">
          Марка и модель автомобиля
        </label>
        <input
          id="car"
          className={inputClass}
          placeholder="Например: Kia Rio, 2018"
          aria-invalid={Boolean(errors.car)}
          {...register("car")}
        />
        <FieldError message={errors.car?.message} />
      </div>

      <div>
        <label className={labelClass} htmlFor="service">
          Тип услуги
        </label>
        <select
          id="service"
          className={inputClass}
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
        <label className={labelClass} htmlFor="problem">
          Описание проблемы
        </label>
        <textarea
          id="problem"
          className={`${inputClass} min-h-32 resize-y`}
          placeholder="Что беспокоит: ошибка на панели, звук, перегрев, ТО, мойка, шиномонтаж..."
          aria-invalid={Boolean(errors.problem)}
          {...register("problem")}
        />
        <FieldError message={errors.problem?.message} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelClass} htmlFor="preferredTime">
            Удобное время для связи / визита
          </label>
          <input
            id="preferredTime"
            className={inputClass}
            placeholder="Сегодня после 16:00"
            aria-invalid={Boolean(errors.preferredTime)}
            {...register("preferredTime")}
          />
          <FieldError message={errors.preferredTime?.message} />
        </div>

        <fieldset>
          <legend className={labelClass}>Предпочтительный способ связи</legend>
          <div className="grid grid-cols-3 gap-2">
            {contactMethods.map((method) => (
              <label
                key={method}
                className="flex min-h-12 cursor-pointer items-center justify-center rounded-md border border-slate-300 bg-white px-2 text-center text-sm font-semibold text-slate-800 transition hover:border-brand-500 has-[:checked]:border-brand-500 has-[:checked]:bg-brand-50 has-[:checked]:text-brand-700"
              >
                <input
                  className="sr-only"
                  type="radio"
                  value={method}
                  {...register("contactMethod")}
                />
                {method}
              </label>
            ))}
          </div>
          <FieldError message={errors.contactMethod?.message} />
        </fieldset>
      </div>

      <div className="space-y-3 rounded-md bg-slate-50 p-4">
        <label className="flex gap-3 text-sm leading-6 text-slate-700">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            {...register("personalDataConsent")}
          />
          <span>
            Я даю согласие на{" "}
            <a className="font-semibold text-brand-700 underline" href="/consent">
              обработку персональных данных
            </a>
          </span>
        </label>
        <FieldError message={errors.personalDataConsent?.message} />

        <label className="flex gap-3 text-sm leading-6 text-slate-700">
          <input
            type="checkbox"
            className="mt-1 h-5 w-5 rounded border-slate-300 text-brand-600 focus:ring-brand-500"
            {...register("policyConsent")}
          />
          <span>
            Я ознакомлен с{" "}
            <a className="font-semibold text-brand-700 underline" href="/privacy">
              Политикой обработки персональных данных
            </a>
          </span>
        </label>
        <FieldError message={errors.policyConsent?.message} />
      </div>

      {serverError ? (
        <div className="rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
          {serverError}
        </div>
      ) : null}

      {serverMessage ? (
        <div className="flex items-start gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0" />
          <span>{serverMessage}</span>
        </div>
      ) : null}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-md bg-brand-600 px-6 py-4 text-base font-bold text-white shadow-glow transition hover:bg-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/35 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? (
          <Loader2 aria-hidden="true" className="h-5 w-5 animate-spin" />
        ) : (
          <Send aria-hidden="true" className="h-5 w-5" />
        )}
        Оставить заявку
      </button>

      <p className="text-sm leading-6 text-slate-600">
        Отправьте заявку - с вами свяжутся, уточнят задачу и подскажут, когда
        удобнее подъехать. Срочно? Позвоните:{" "}
        <a className="font-semibold text-brand-700 underline" href={business.phoneHref}>
          {business.phone}
        </a>
        .
      </p>
    </form>
  );
}
