export const serviceOptions = [
  "Диагностика",
  "ТО / замена масла",
  "Шиномонтаж",
  "Развал-схождение",
  "Ремонт тормозной системы",
  "Ремонт двигателя",
  "Ремонт КПП / АКПП",
  "Кондиционер",
  "Мойка / полировка",
  "Другое"
] as const;

export const contactMethods = ["Звонок", "WhatsApp", "Telegram"] as const;

const whatsappText = encodeURIComponent(
  "Здравствуйте. Хочу оставить заявку в автосервис Форсаж."
);

export const business = {
  name: "Форсаж",
  legalName: "Форсаж",
  address: "Октябрьский просп., 14, Подольск",
  phone: "+7 (905) 535-42-24",
  phoneHref: "tel:+79055354224",
  whatsappHref: `https://wa.me/79055354224?text=${whatsappText}`,
  mapUrl: "https://yandex.ru/maps/-/CPwAMJyl",
  mapEmbedUrl:
    "https://yandex.ru/map-widget/v1/?ll=37.508713%2C55.433673&mode=search&oid=1062125429&ol=biz&z=16",
  routeUrl: "https://yandex.ru/maps/-/CPwAMJyl",
  rating: "4,3",
  ratingValue: 4.3,
  ratingCount: 320,
  workingHours: "ежедневно 09:00-21:00",
  washPrice: "от 350 ₽"
};

export const seoKeywords = [
  "автосервис Подольск",
  "автосервис Октябрьский проспект Подольск",
  "ремонт авто Подольск",
  "диагностика автомобиля Подольск",
  "шиномонтаж Подольск",
  "развал схождение Подольск",
  "замена масла Подольск",
  "ремонт тормозной системы Подольск",
  "ремонт кондиционера авто Подольск",
  "автомойка Подольск",
  "мойка кузова Подольск",
  "ремонт двигателя Подольск",
  "ремонт КПП Подольск",
  "ремонт АКПП Подольск"
];

export function getSiteUrl() {
  const rawUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!rawUrl) {
    return "https://forsazh-podolsk.example.com";
  }

  try {
    return new URL(rawUrl).origin;
  } catch {
    return "https://forsazh-podolsk.example.com";
  }
}
