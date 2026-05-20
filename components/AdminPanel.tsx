"use client";

import { useEffect, useMemo, useState } from "react";
import type { FormEvent } from "react";
import { LockKeyhole, LogOut, RefreshCw } from "lucide-react";
import { leadStatusLabels, type LeadStatus } from "@/lib/schemas";

type LeadRow = {
  id: string;
  createdAt: string;
  name: string;
  phone: string;
  car: string;
  service: string;
  problem: string;
  preferredTime: string;
  contactMethod: string;
  status: LeadStatus;
};

const statusOptions = Object.entries(leadStatusLabels) as [LeadStatus, string][];

function formatDate(value: string) {
  return new Intl.DateTimeFormat("ru-RU", {
    dateStyle: "short",
    timeStyle: "short"
  }).format(new Date(value));
}

export function AdminPanel() {
  const [password, setPassword] = useState("");
  const [leads, setLeads] = useState<LeadRow[]>([]);
  const [authorized, setAuthorized] = useState<boolean | null>(null);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const leadCount = useMemo(() => leads.length, [leads]);

  async function loadLeads() {
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/admin/leads", { credentials: "include" });

    if (response.status === 401) {
      setAuthorized(false);
      setLoading(false);
      return;
    }

    if (!response.ok) {
      const result = (await response.json().catch(() => null)) as { message?: string } | null;
      setMessage(result?.message ?? "Не удалось загрузить заявки.");
      setLoading(false);
      return;
    }

    const result = (await response.json()) as { leads: LeadRow[] };
    setLeads(result.leads);
    setAuthorized(true);
    setLoading(false);
  }

  useEffect(() => {
    let cancelled = false;

    fetch("/api/admin/leads", { credentials: "include" })
      .then(async (response) => {
        if (cancelled) {
          return;
        }

        if (response.status === 401) {
          setAuthorized(false);
          return;
        }

        if (!response.ok) {
          const result = (await response.json().catch(() => null)) as {
            message?: string;
          } | null;
          setMessage(result?.message ?? "Не удалось загрузить заявки.");
          return;
        }

        const result = (await response.json()) as { leads: LeadRow[] };
        setLeads(result.leads);
        setAuthorized(true);
      })
      .catch(() => {
        if (!cancelled) {
          setMessage("Не удалось загрузить заявки.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);

  async function login(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    const response = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ password })
    });

    if (!response.ok) {
      const result = (await response.json().catch(() => null)) as { message?: string } | null;
      setMessage(result?.message ?? "Не удалось войти.");
      setAuthorized(false);
      setLoading(false);
      return;
    }

    setPassword("");
    await loadLeads();
  }

  async function logout() {
    await fetch("/api/admin/logout", { method: "POST", credentials: "include" });
    setAuthorized(false);
    setLeads([]);
  }

  async function updateStatus(id: string, status: LeadStatus) {
    setMessage("");
    const response = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id, status })
    });

    if (!response.ok) {
      setMessage("Не удалось обновить статус.");
      return;
    }

    const result = (await response.json()) as { lead: LeadRow };
    setLeads((current) =>
      current.map((lead) => (lead.id === id ? { ...lead, status: result.lead.status } : lead))
    );
  }

  if (authorized === false) {
    return (
      <main className="min-h-dvh bg-slate-950 px-4 py-10 text-white">
        <div className="mx-auto max-w-md rounded-md border border-white/10 bg-white p-6 text-slate-950 shadow-soft">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-md bg-slate-950 text-white">
              <LockKeyhole aria-hidden="true" className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Админка заявок</h1>
              <p className="text-sm text-slate-600">Страница закрыта от индексации.</p>
            </div>
          </div>

          <form className="space-y-4" onSubmit={login}>
            <div>
              <label className="mb-2 block text-sm font-semibold" htmlFor="admin-password">
                Пароль администратора
              </label>
              <input
                id="admin-password"
                className="min-h-12 w-full rounded-md border border-slate-300 px-4 py-3 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                autoComplete="current-password"
              />
            </div>
            {message ? <p className="text-sm font-medium text-red-700">{message}</p> : null}
            <button
              className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-brand-600 px-5 py-3 font-bold text-white transition hover:bg-brand-500 disabled:opacity-60"
              type="submit"
              disabled={loading}
            >
              Войти
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-dvh bg-slate-100 px-4 py-6 text-slate-950">
      <div className="mx-auto max-w-7xl">
        <div className="mb-5 flex flex-col gap-3 rounded-md bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Заявки с сайта</h1>
            <p className="text-sm text-slate-600">Всего загружено: {leadCount}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-slate-300 bg-white px-4 text-sm font-semibold transition hover:border-brand-500"
              type="button"
              onClick={() => void loadLeads()}
              disabled={loading}
            >
              <RefreshCw aria-hidden="true" className="h-4 w-4" />
              Обновить
            </button>
            <button
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800"
              type="button"
              onClick={() => void logout()}
            >
              <LogOut aria-hidden="true" className="h-4 w-4" />
              Выйти
            </button>
          </div>
        </div>

        {message ? (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-800">
            {message}
          </div>
        ) : null}

        <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="min-w-[1100px] divide-y divide-slate-200 text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-4 py-3">Дата</th>
                  <th className="px-4 py-3">Имя</th>
                  <th className="px-4 py-3">Телефон</th>
                  <th className="px-4 py-3">Услуга</th>
                  <th className="px-4 py-3">Автомобиль</th>
                  <th className="px-4 py-3">Комментарий</th>
                  <th className="px-4 py-3">Время</th>
                  <th className="px-4 py-3">Связь</th>
                  <th className="px-4 py-3">Статус</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {leads.map((lead) => (
                  <tr key={lead.id} className="align-top">
                    <td className="whitespace-nowrap px-4 py-4 text-slate-600">
                      {formatDate(lead.createdAt)}
                    </td>
                    <td className="px-4 py-4 font-semibold">{lead.name}</td>
                    <td className="whitespace-nowrap px-4 py-4">
                      <a className="text-brand-700 underline" href={`tel:${lead.phone}`}>
                        {lead.phone}
                      </a>
                    </td>
                    <td className="px-4 py-4">{lead.service}</td>
                    <td className="px-4 py-4">{lead.car}</td>
                    <td className="max-w-sm px-4 py-4 leading-6">{lead.problem}</td>
                    <td className="px-4 py-4">{lead.preferredTime}</td>
                    <td className="px-4 py-4">{lead.contactMethod}</td>
                    <td className="px-4 py-4">
                      <select
                        className="min-h-10 rounded-md border border-slate-300 bg-white px-3 py-2 font-medium outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
                        value={lead.status}
                        onChange={(event) =>
                          void updateStatus(lead.id, event.target.value as LeadStatus)
                        }
                      >
                        {statusOptions.map(([value, label]) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
                {!leads.length && !loading ? (
                  <tr>
                    <td className="px-4 py-10 text-center text-slate-500" colSpan={9}>
                      Заявок пока нет.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}
