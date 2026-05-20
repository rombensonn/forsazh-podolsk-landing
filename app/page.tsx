import {
  AlertTriangle,
  Car,
  CheckCircle,
  Clock,
  Disc,
  Droplets,
  Fan,
  Gauge,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Star,
  Wrench,
  Wifi
} from "lucide-react";
import Image from "next/image";
import { AnimatedSection } from "@/components/AnimatedSection";
import { HeroLeadForm } from "@/components/HeroLeadForm";
import { LeadForm } from "@/components/LeadForm";
import { ServiceSelectButton } from "@/components/ServiceSelectButton";
import { business, getSiteUrl } from "@/lib/business";
import type { LeadFormInput } from "@/lib/schemas";

const siteUrl = getSiteUrl();

const serviceCards: Array<{
  title: string;
  description: string;
  icon: typeof Car;
  formValue: LeadFormInput["service"];
}> = [
  {
    title: "Диагностика автомобиля",
    description:
      "Компьютерная диагностика и первичный осмотр, чтобы понять причину неисправности и не менять лишнее.",
    icon: Search,
    formValue: "Диагностика"
  },
  {
    title: "ТО и замена масла",
    description: "Базовое обслуживание, замена масла, фильтров и расходников.",
    icon: Wrench,
    formValue: "ТО / замена масла"
  },
  {
    title: "Шиномонтаж",
    description: "Сезонная замена, ремонт колес, балансировка.",
    icon: Disc,
    formValue: "Шиномонтаж"
  },
  {
    title: "Развал-схождение",
    description:
      "Настройка углов установки колес для устойчивости и равномерного износа шин.",
    icon: Gauge,
    formValue: "Развал-схождение"
  },
  {
    title: "Ремонт тормозной системы",
    description: "Проверка, замена и ремонт элементов тормозной системы.",
    icon: ShieldCheck,
    formValue: "Ремонт тормозной системы"
  },
  {
    title: "Ремонт двигателя, КПП и АКПП",
    description: "Осмотр, диагностика и ремонт сложных узлов после согласования работ.",
    icon: Settings,
    formValue: "Ремонт КПП / АКПП"
  },
  {
    title: "Кондиционер",
    description: "Заправка и ремонт автокондиционера.",
    icon: Fan,
    formValue: "Кондиционер"
  },
  {
    title: "Автомойка и полировка",
    description: "Мойка кузова от 350 ₽, уход за внешним видом автомобиля, полировка.",
    icon: Droplets,
    formValue: "Мойка / полировка"
  }
];

const painItems = [
  "Машина греется, троит, плохо заводится или появились ошибки",
  "Нужна диагностика, но не хочется попасть на лишние работы",
  "Непонятно, сколько времени займет ремонт",
  "Нужно сделать ТО, замену масла или проверить тормоза",
  "Нужен шиномонтаж, сход-развал или мойка в одном месте",
  "Хочется заранее оставить заявку, а не ждать у бокса без понимания"
];

const processSteps = [
  {
    title: "Оставляете заявку",
    text: "Выберите услугу, укажите марку авто, телефон и удобное время.",
    image: "/images/process/process-1.jpg",
    alt: "Водитель оставляет заявку с телефона в автомобиле"
  },
  {
    title: "Уточняем задачу",
    text: "С вами связываются, чтобы понять проблему и согласовать визит.",
    image: "/images/process/process-2.jpg",
    alt: "Мастер уточняет задачу рядом с автомобилем в сервисе"
  },
  {
    title: "Проводим осмотр или диагностику",
    text: "Мастер проверяет автомобиль и объясняет, что нужно сделать.",
    image: "/images/process/process-3.jpg",
    alt: "Мастер осматривает двигатель автомобиля с диагностическим инструментом"
  },
  {
    title: "Согласовываем работы",
    text: "После осмотра согласовываются дальнейшие действия, сроки и ориентир по стоимости.",
    image: "/images/process/process-4.jpg",
    alt: "Мастер и клиент согласовывают дальнейшие работы после осмотра"
  }
];

const advantages = [
  "Автосервис и мойка в одном месте",
  "Ежедневный график с 09:00 до 21:00",
  "Диагностика и широкий список ремонтных работ",
  "Шиномонтаж и развал-схождение",
  "Можно сделать ТО, замену масла и базовое обслуживание",
  "В отзывах часто отмечают скорость, объяснения мастеров и адекватные цены",
  "Есть постоянные клиенты",
  "Удобное расположение в Подольске"
];

const prices = [
  ["Мойка кузова", "от 350 ₽"],
  ["Диагностика", "стоимость уточняется по задаче"],
  ["ТО и замена масла", "после уточнения автомобиля и расходников"],
  ["Шиномонтаж", "зависит от радиуса и объема работ"],
  ["Развал-схождение", "уточняется при обращении"],
  ["Ремонт двигателя / КПП / АКПП", "после диагностики"],
  ["Кондиционер", "после осмотра системы"]
];

const reviews = [
  "Быстро нашли причину перегрева и сделали машину в кратчайшие сроки.",
  "Профессионально диагностировали проблему, все объяснили и уложились в сроки.",
  "Делают только то, о чем договорились, лишнее не навязывают.",
  "Подсказали, что срочно менять, а что может подождать.",
  "Есть автомойка, сервис и комната ожидания."
];

const faq = [
  {
    question: "Можно ли узнать точную цену заранее?",
    answer:
      "Ориентир можно подсказать после уточнения задачи, но точная стоимость зависит от состояния автомобиля, объема работ и запчастей. Перед началом ремонта работы согласовываются."
  },
  {
    question: "Можно ли записаться заранее?",
    answer:
      "Да, оставьте заявку на сайте или позвоните. Укажите услугу, автомобиль и удобное время - с вами свяжутся для согласования."
  },
  {
    question: "Делаете ли диагностику?",
    answer: "Да, доступна компьютерная диагностика и первичный осмотр автомобиля."
  },
  {
    question: "Есть ли мойка?",
    answer: "Да, работает автомойка. Мойка кузова - от 350 ₽."
  },
  {
    question: "Работаете ли в выходные?",
    answer: "Да, сервис работает ежедневно с 09:00 до 21:00."
  },
  {
    question: "Можно ли приехать на шиномонтаж и развал-схождение?",
    answer: "Да, среди услуг есть шиномонтаж и развал-схождение."
  },
  {
    question: "Где находится сервис?",
    answer: "Подольск, Октябрьский проспект, 14."
  }
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "AutoRepair",
  "@id": `${siteUrl}#forsazh`,
  name: business.name,
  url: siteUrl,
  image: `${siteUrl}/images/workshop-hero.svg`,
  telephone: business.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Октябрьский просп., 14",
    addressLocality: "Подольск",
    addressCountry: "RU"
  },
  openingHours: "Mo-Su 09:00-21:00",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: business.ratingValue,
    ratingCount: business.ratingCount
  },
  priceRange: "Мойка кузова от 350 ₽; ремонт по согласованию",
  sameAs: [business.mapUrl],
  areaServed: "Подольск",
  makesOffer: serviceCards.map((service) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Service",
      name: service.title
    }
  }))
};

function SectionIntro({
  eyebrow,
  title,
  text
}: {
  eyebrow?: string;
  title: string;
  text?: string;
}) {
  return (
    <div className="mx-auto mb-10 max-w-3xl text-center">
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <h2 className="text-balance text-3xl font-bold tracking-normal text-slate-950 md:text-4xl">
        {title}
      </h2>
      {text ? <p className="mt-4 text-lg leading-8 text-slate-600">{text}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/95 text-white backdrop-blur">
        <div className="section-shell flex min-h-16 items-center justify-between gap-4">
          <a className="flex items-center gap-3" href="#top" aria-label="Форсаж, на главную">
            <span className="flex h-10 w-10 items-center justify-center rounded-md bg-brand-600 font-black">
              Ф
            </span>
            <span>
              <span className="block text-base font-black leading-5">Форсаж</span>
              <span className="block text-xs text-slate-300">Подольск, Октябрьский просп.</span>
            </span>
          </a>

          <nav className="hidden items-center gap-6 text-sm font-semibold text-slate-200 lg:flex">
            <a className="transition hover:text-white" href="#services">
              Услуги
            </a>
            <a className="transition hover:text-white" href="#prices">
              Цены
            </a>
            <a className="transition hover:text-white" href="#reviews">
              Отзывы
            </a>
            <a className="transition hover:text-white" href="#contacts">
              Контакты
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              className="inline-flex min-h-11 items-center gap-2 rounded-md border border-white/15 px-4 text-sm font-bold transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-brand-500"
              href={business.phoneHref}
            >
              <Phone aria-hidden="true" className="h-4 w-4" />
              {business.phone}
            </a>
            <a
              className="inline-flex min-h-11 items-center rounded-md bg-brand-600 px-4 text-sm font-bold text-white shadow-glow transition hover:bg-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500"
              href="#request"
            >
              Записаться
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="industrial-hero relative overflow-hidden text-white">
          <div className="section-shell relative z-10 grid gap-10 py-14 md:py-16 lg:grid-cols-[1fr_0.86fr] lg:items-center lg:py-20">
            <div>
              <div className="mb-5 inline-flex flex-wrap items-center gap-2 rounded-md border border-white/10 bg-white/10 px-3 py-2 text-sm font-semibold text-slate-100">
                <Star aria-hidden="true" className="h-4 w-4 fill-brand-500 text-brand-500" />
                Рейтинг {business.rating} на Яндекс Картах · {business.ratingCount} оценок
              </div>

              <h1 className="max-w-4xl text-balance text-4xl font-black tracking-normal text-white sm:text-5xl lg:text-6xl">
                Автосервис и автомойка «Форсаж» в Подольске
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200 md:text-xl">
                Диагностика, ТО, ремонт, шиномонтаж, развал-схождение и мойка на
                Октябрьском проспекте. Оставьте заявку - уточним задачу, подскажем
                по времени и сориентируем по дальнейшим действиям.
              </p>

              <div className="mt-8 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                <a
                  className="group inline-flex min-h-[58px] w-full items-center justify-between gap-3 rounded-[3px] bg-brand-600 px-5 py-3 text-left text-[15px] font-black leading-5 text-white shadow-glow transition hover:bg-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/35"
                  href="#request"
                >
                  <span>Записаться на сервис</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] bg-white/10 transition group-hover:bg-white/[0.16]">
                    <Wrench aria-hidden="true" className="h-5 w-5" />
                  </span>
                </a>
                <a
                  className="group inline-flex min-h-[58px] w-full items-center justify-between gap-3 rounded-[3px] border border-white/[0.18] bg-white/[0.03] px-5 py-3 text-left text-[15px] font-black leading-5 text-white transition hover:border-white/30 hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
                  href={business.phoneHref}
                >
                  <span>Позвонить</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-white/10 bg-white/[0.08] text-slate-100 transition group-hover:bg-white/[0.14]">
                    <Phone aria-hidden="true" className="h-5 w-5" />
                  </span>
                </a>
                <a
                  className="group inline-flex min-h-[58px] w-full items-center justify-between gap-3 rounded-[3px] border border-white/[0.18] bg-white/[0.03] px-5 py-3 text-left text-[15px] font-black leading-5 text-white transition hover:border-white/30 hover:bg-white/10 focus:outline-none focus:ring-4 focus:ring-white/20"
                  href={business.routeUrl}
                >
                  <span>Построить маршрут</span>
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-white/10 bg-white/[0.08] text-slate-100 transition group-hover:bg-white/[0.14]">
                    <Navigation aria-hidden="true" className="h-5 w-5" />
                  </span>
                </a>
              </div>

              <dl className="relative mt-8 max-w-2xl overflow-hidden rounded-[3px] border border-white/15 bg-slate-950/70 shadow-[0_22px_80px_rgba(0,0,0,0.34)]">
                <div className="absolute left-0 top-0 h-full w-1 bg-brand-600" />
                <div className="grid gap-px bg-white/10 sm:grid-cols-[0.95fr_1.3fr]">
                  <div className="relative flex items-center gap-4 bg-[linear-gradient(145deg,rgba(30,41,59,0.9),rgba(15,23,42,0.78))] p-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[3px] border border-white/10 bg-white/10 text-brand-100">
                        <Clock aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <div>
                      <dt className="font-mono text-[11px] font-black uppercase tracking-[0.18em] text-slate-300">
                        График
                      </dt>
                      <dd className="mt-2 text-2xl font-black leading-tight text-white">
                        Ежедневно 09:00-21:00
                      </dd>
                      <p className="mt-1 text-sm font-medium leading-5 text-slate-300">
                        Можно заранее согласовать удобное время.
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-px bg-white/10 sm:grid-cols-[1.25fr_0.75fr]">
                    <div className="group relative bg-[linear-gradient(145deg,rgba(15,23,42,0.72),rgba(30,41,59,0.82))] p-4 transition hover:bg-slate-800/80">
                      <div className="flex items-start gap-3">
                        <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-[3px] border border-white/10 bg-white/[0.08] text-brand-100">
                          <MapPin aria-hidden="true" className="h-4 w-4" />
                        </span>
                        <div>
                          <dt className="font-mono text-[11px] font-black uppercase tracking-[0.16em] text-slate-400">
                            Адрес
                          </dt>
                          <dd className="mt-1 text-base font-black leading-6 text-white">
                            {business.address}
                          </dd>
                        </div>
                      </div>
                    </div>

                    <div className="group relative bg-[linear-gradient(145deg,rgba(15,23,42,0.72),rgba(38,18,14,0.66))] p-4 transition hover:bg-slate-800/80">
                      <span className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-[3px] border border-white/10 bg-brand-500/10 text-brand-100">
                        <Droplets aria-hidden="true" className="h-4 w-4" />
                      </span>
                      <div className="pr-10">
                        <dt className="font-mono text-[11px] font-black uppercase tracking-[0.16em] text-slate-400">
                          Мойка кузова
                        </dt>
                        <dd className="mt-1 whitespace-nowrap text-xl font-black leading-6 text-white">
                          {business.washPrice}
                        </dd>
                        <p className="mt-1 text-xs font-medium leading-5 text-slate-300">
                          Быстрый ориентир
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </dl>
            </div>

            <div className="relative overflow-hidden rounded-[3px] border border-white/[0.12] bg-slate-950/[0.72] p-4 shadow-[0_26px_100px_rgba(0,0,0,0.38)] backdrop-blur md:p-5">
              <div className="absolute left-0 top-0 h-full w-1 bg-brand-600" />
              <div className="relative">
                <div className="mb-5 flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono text-xs font-black uppercase tracking-[0.22em] text-brand-100">
                      Быстрая заявка
                    </p>
                    <h2 className="mt-2 text-2xl font-black tracking-normal text-white">
                      Оставьте данные для связи
                    </h2>
                    <p className="mt-2 text-sm leading-6 text-slate-300">
                      Уточним задачу, подскажем по времени и дальнейшим действиям.
                    </p>
                  </div>
                  <div className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-[3px] border border-brand-500/30 bg-brand-500/10 text-brand-100 sm:flex">
                    <Send aria-hidden="true" className="h-5 w-5" />
                  </div>
                </div>
                <HeroLeadForm />
              </div>
            </div>
          </div>
        </section>

        <AnimatedSection id="services" className="bg-slate-50 py-16 md:py-20">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Услуги"
              title="Быстрый выбор услуги"
              text="Если причина неисправности не очевидна, начните с диагностики. Так проще понять, что нужно делать сейчас, а что может подождать."
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {serviceCards.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title}
                    className="flex h-full flex-col rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-brand-200 hover:shadow-soft"
                  >
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-md bg-brand-50 text-brand-700">
                      <Icon aria-hidden="true" className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-950">{service.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{service.description}</p>
                    <div className="flex-1" aria-hidden="true" />
                    <ServiceSelectButton service={service.formValue} />
                  </article>
                );
              })}
            </div>

            <div className="mt-8 rounded-md border border-brand-200 bg-brand-50 p-5 text-center text-lg font-semibold text-brand-900">
              Не знаете, что выбрать? Опишите проблему - подскажем, с чего начать.
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-service-grid bg-[length:38px_38px] opacity-40"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-brand-500 to-transparent" />
          <div className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 translate-x-1/3 rounded-full bg-brand-600/10 blur-3xl" />

          <div className="section-shell relative grid gap-6 lg:grid-cols-[0.82fr_1.18fr] lg:items-stretch">
            <div className="relative overflow-hidden rounded-[3px] border border-white/10 bg-[linear-gradient(145deg,rgba(30,41,59,0.92),rgba(2,6,23,0.96))] p-5 shadow-[0_24px_80px_rgba(0,0,0,0.34)] md:p-7">
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.10]"
                aria-hidden="true"
                style={{
                  backgroundImage:
                    "repeating-linear-gradient(135deg, transparent 0 13px, rgba(255,255,255,0.8) 13px 14px)"
                }}
              />
              <div className="absolute left-0 top-0 h-full w-1 bg-brand-600" />

              <div className="relative">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <p className="font-mono text-xs font-black uppercase tracking-[0.22em] text-brand-100">
                    Ситуации
                  </p>
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-slate-400">
                    <span className="h-2 w-2 rounded-full bg-brand-500 shadow-[0_0_18px_rgba(240,68,46,0.9)]" />
                    fault check
                  </div>
                </div>

                <h2 className="text-balance text-3xl font-black tracking-normal text-white md:text-4xl">
                  Когда с машиной что-то не так, важно не гадать, а быстро понять
                  причину
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-300">
                  Оставьте заявку на сайте: укажите авто, проблему, услугу и удобное
                  время. Сервис свяжется с вами, уточнит задачу и подскажет дальнейшие
                  действия.
                </p>

                <div className="mt-7 grid gap-2 border-y border-white/10 py-4 font-mono text-xs uppercase tracking-[0.14em] text-slate-300 sm:grid-cols-3">
                  <span>01 задача</span>
                  <span>02 время</span>
                  <span>03 осмотр</span>
                </div>

                <a
                  className="mt-7 inline-flex min-h-[52px] items-center justify-center gap-3 rounded-[3px] bg-brand-600 px-6 text-base font-black text-white shadow-glow transition hover:bg-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/35"
                  href="#request"
                >
                  Описать проблему
                  <Wrench aria-hidden="true" className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div className="relative overflow-hidden rounded-[3px] border border-white/10 bg-white/[0.04] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.22)]">
              <div className="mb-3 flex items-center justify-between border-b border-white/10 px-2 pb-3">
                <div>
                  <p className="font-mono text-xs font-black uppercase tracking-[0.22em] text-slate-400">
                    Driver symptoms
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-200">
                    Частые поводы оставить заявку заранее
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-[3px] border border-brand-500/30 bg-brand-500/10 text-brand-100">
                  <Gauge aria-hidden="true" className="h-5 w-5" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {painItems.map((item, index) => (
                  <div
                    key={item}
                    className="group relative min-h-[112px] overflow-hidden rounded-[3px] border border-white/10 bg-slate-900/80 p-4 transition hover:border-brand-500/40 hover:bg-slate-900"
                  >
                    <div className="absolute inset-y-0 left-0 w-1 bg-slate-700 transition group-hover:bg-brand-600" />
                    <div className="absolute right-3 top-3 font-mono text-[11px] font-black text-white/20">
                      F-{String(index + 1).padStart(2, "0")}
                    </div>
                    <div className="relative flex gap-3">
                      <AlertTriangle
                        aria-hidden="true"
                        className="mt-1 h-5 w-5 shrink-0 text-brand-500"
                      />
                      <p className="pr-8 font-semibold leading-7 text-slate-100">{item}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="relative overflow-hidden bg-slate-950 py-16 text-white md:py-20">
          <div
            className="pointer-events-none absolute inset-0 bg-service-grid bg-[length:42px_42px] opacity-35"
            aria-hidden="true"
          />
          <div className="pointer-events-none absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-brand-500 to-transparent" />

          <div className="section-shell relative">
            <div className="mb-10 grid gap-6 lg:grid-cols-[0.78fr_1fr] lg:items-end">
              <div>
                <p className="font-mono text-sm font-black uppercase tracking-[0.22em] text-brand-500">
                  Процесс
                </p>
                <h2 className="mt-3 text-balance text-3xl font-black tracking-normal text-white md:text-4xl">
                  Как проходит обращение
                </h2>
              </div>
              <p className="max-w-3xl text-lg leading-8 text-slate-300">
                Заявка помогает заранее понять задачу и согласовать удобное время,
                но финальные работы определяются после осмотра автомобиля.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {processSteps.map((step, index) => (
                <article
                  key={step.title}
                  className="group overflow-hidden rounded-[3px] border border-white/10 bg-slate-900/80 shadow-[0_24px_70px_rgba(0,0,0,0.24)] transition hover:-translate-y-1 hover:border-brand-500/40"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-800">
                    <Image
                      src={step.image}
                      width={1000}
                      height={625}
                      alt={step.alt}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.04]"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/10 to-transparent" />
                    <div className="absolute left-3 top-3 flex h-11 w-11 items-center justify-center rounded-[3px] bg-brand-600 text-lg font-black shadow-glow">
                      {index + 1}
                    </div>
                    <div className="absolute bottom-3 right-3 rounded-[3px] border border-white/15 bg-slate-950/70 px-2.5 py-1 font-mono text-[10px] font-black uppercase tracking-[0.16em] text-slate-200 backdrop-blur">
                      phone shot
                    </div>
                  </div>
                  <div className="relative p-5">
                    <div className="absolute inset-y-5 left-0 w-1 bg-brand-600" />
                    <h3 className="pl-3 text-lg font-black leading-7 text-white">
                      {step.title}
                    </h3>
                    <p className="mt-3 pl-3 leading-7 text-slate-300">{step.text}</p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-8 rounded-[3px] border border-brand-500/30 bg-brand-500/10 p-5 text-base leading-7 text-brand-50">
              Итоговая стоимость зависит от состояния автомобиля, объема работ и
              запчастей. Перед началом работ все согласовывается.
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="bg-white py-16 md:py-20">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Почему обращаются"
              title="Почему водители обращаются в «Форсаж»"
            />

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {advantages.map((advantage) => (
                <div
                  key={advantage}
                  className="flex gap-3 rounded-md border border-slate-200 bg-slate-50 p-4"
                >
                  <CheckCircle aria-hidden="true" className="mt-1 h-5 w-5 shrink-0 text-brand-600" />
                  <p className="font-medium leading-7 text-slate-800">{advantage}</p>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="prices" className="bg-slate-50 py-16 md:py-20">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Цены"
              title="Цены и ориентиры"
              text="Не называем точную цену без осмотра, когда она зависит от состояния автомобиля и запчастей."
            />

            <div className="overflow-hidden rounded-md border border-slate-200 bg-white shadow-sm">
              <div className="grid bg-slate-950 px-5 py-4 text-sm font-bold uppercase tracking-wide text-white sm:grid-cols-[0.9fr_1.1fr]">
                <span>Услуга</span>
                <span className="hidden sm:block">Ориентир</span>
              </div>
              {prices.map(([name, price]) => (
                <div
                  key={name}
                  className="grid gap-2 border-t border-slate-100 px-5 py-4 sm:grid-cols-[0.9fr_1.1fr]"
                >
                  <div className="font-bold text-slate-950">{name}</div>
                  <div className="text-slate-700">{price}</div>
                </div>
              ))}
            </div>

            <p className="mt-5 rounded-md border border-slate-200 bg-white p-5 leading-7 text-slate-700">
              Оставьте заявку - уточним автомобиль, задачу и подскажем ориентир по
              работам. Финальная стоимость зависит от состояния автомобиля и
              согласовывается до начала ремонта.
            </p>
          </div>
        </AnimatedSection>

        <AnimatedSection id="reviews" className="bg-white py-16 md:py-20">
          <div className="section-shell">
            <SectionIntro
              eyebrow="Отзывы"
              title="Отзывы и доверие"
              text="Короткие смыслы из отзывов клиентов: скорость, объяснения мастеров, согласование работ и понятный подход."
            />

            <div className="grid gap-4 lg:grid-cols-[1fr_360px]">
              <div className="grid gap-4 md:grid-cols-2">
                {reviews.map((review) => (
                  <article key={review} className="rounded-md border border-slate-200 bg-slate-50 p-5">
                    <div className="mb-4 flex gap-1 text-brand-600" aria-hidden="true">
                      {Array.from({ length: 5 }).map((_, index) => (
                        <Star key={index} className="h-4 w-4 fill-brand-500" />
                      ))}
                    </div>
                    <p className="text-lg font-semibold leading-8 text-slate-900">«{review}»</p>
                  </article>
                ))}
              </div>

              <aside className="rounded-md border border-slate-200 bg-slate-950 p-6 text-white">
                <p className="text-sm font-semibold uppercase tracking-[0.12em] text-brand-100">
                  Яндекс Карты
                </p>
                <div className="mt-4 flex items-end gap-3">
                  <span className="text-6xl font-black">{business.rating}</span>
                  <span className="pb-2 text-slate-300">из 5</span>
                </div>
                <p className="mt-3 text-lg font-semibold">{business.ratingCount} оценок</p>
                <a
                  className="mt-6 inline-flex min-h-[52px] w-full items-center justify-center rounded-md bg-brand-600 px-5 font-bold text-white transition hover:bg-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/35"
                  href={business.mapUrl}
                >
                  Смотреть карточку на Яндекс Картах
                </a>
              </aside>
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="request" className="bg-slate-950 py-16 text-white md:py-20">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.78fr_1fr] lg:items-start">
            <div>
              <p className="eyebrow mb-3">Заявка</p>
              <h2 className="text-balance text-3xl font-bold tracking-normal text-white md:text-4xl">
                Запишитесь на сервис без долгих переписок
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-200">
                Отправьте заявку - с вами свяжутся, уточнят задачу и подскажут,
                когда удобнее подъехать.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  ["Что нужно указать", "Автомобиль, услугу, проблему и удобное время."],
                  ["Что будет дальше", "Сервис уточнит задачу и сориентирует по дальнейшим действиям."],
                  ["По цене", "Ориентир возможен после уточнения, финальная стоимость согласовывается до ремонта."]
                ].map(([label, value]) => (
                  <div key={label} className="rounded-md border border-white/10 bg-white/10 p-4">
                    <p className="text-sm text-slate-300">{label}</p>
                    <p className="mt-1 font-semibold leading-7 text-white">{value}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-md bg-white p-5 text-slate-950 shadow-2xl md:p-7">
              <LeadForm />
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection className="bg-slate-50 py-16 md:py-20">
          <div className="section-shell">
            <SectionIntro eyebrow="FAQ" title="Частые вопросы" />

            <div className="mx-auto max-w-4xl space-y-3">
              {faq.map((item) => (
                <details
                  key={item.question}
                  className="group rounded-md border border-slate-200 bg-white p-5 shadow-sm"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold text-slate-950">
                    {item.question}
                    <span className="text-brand-600 transition group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-4 leading-7 text-slate-700">{item.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </AnimatedSection>

        <AnimatedSection id="contacts" className="bg-white py-16 md:py-20">
          <div className="section-shell grid gap-8 lg:grid-cols-[0.86fr_1.14fr] lg:items-stretch">
            <div>
              <p className="eyebrow mb-3">Контакты</p>
              <h2 className="text-balance text-3xl font-bold tracking-normal text-slate-950 md:text-4xl">
                Форсаж
              </h2>
              <div className="mt-6 space-y-4 text-lg leading-8 text-slate-700">
                <p className="flex gap-3">
                  <MapPin aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-brand-600" />
                  <span>{business.address}</span>
                </p>
                <p className="flex gap-3">
                  <Phone aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-brand-600" />
                  <a className="font-semibold text-slate-950 underline" href={business.phoneHref}>
                    {business.phone}
                  </a>
                </p>
                <p className="flex gap-3">
                  <Clock aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-brand-600" />
                  <span>Ежедневно 09:00-21:00</span>
                </p>
                <p className="flex gap-3">
                  <Wifi aria-hidden="true" className="mt-1 h-6 w-6 shrink-0 text-brand-600" />
                  <span>Для клиентов доступен Wi-Fi.</span>
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md bg-brand-600 px-6 font-bold text-white transition hover:bg-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-500/35"
                  href={business.phoneHref}
                >
                  <Phone aria-hidden="true" className="h-5 w-5" />
                  Позвонить
                </a>
                <a
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-slate-300 px-6 font-bold text-slate-950 transition hover:border-brand-500 hover:text-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-500/20"
                  href={business.routeUrl}
                >
                  <Navigation aria-hidden="true" className="h-5 w-5" />
                  Построить маршрут
                </a>
                <a
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-slate-300 px-6 font-bold text-slate-950 transition hover:border-brand-500 hover:text-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-500/20"
                  href={business.mapUrl}
                >
                  <MapPin aria-hidden="true" className="h-5 w-5" />
                  Открыть в Яндекс Картах
                </a>
                <a
                  className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-md border border-slate-300 px-6 font-bold text-slate-950 transition hover:border-brand-500 hover:text-brand-700 focus:outline-none focus:ring-4 focus:ring-brand-500/20"
                  href={business.whatsappHref}
                >
                  <MessageCircle aria-hidden="true" className="h-5 w-5" />
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="relative min-h-[420px] overflow-hidden rounded-md border border-slate-200 bg-slate-100 shadow-soft">
              <iframe
                className="absolute inset-0 h-full w-full border-0"
                src={business.mapEmbedUrl}
                title="Яндекс Карта: Форсаж, Октябрьский просп., 14, Подольск"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </AnimatedSection>
      </main>

      <footer className="bg-slate-950 py-8 text-slate-300">
        <div className="section-shell flex flex-col gap-4 text-sm md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {business.name}. Реквизиты организации уточняются владельцем сайта.</p>
          <div className="flex flex-wrap gap-4">
            <a className="underline transition hover:text-white" href="/privacy">
              Политика обработки персональных данных
            </a>
            <a className="underline transition hover:text-white" href="/consent">
              Согласие на обработку персональных данных
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
