import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Политика обработки персональных данных",
  description:
    "Политика обработки персональных данных сайта автосервиса и автомойки Форсаж в Подольске.",
  robots: {
    index: true,
    follow: true
  }
};

export default function PrivacyPage() {
  return (
    <main className="bg-slate-50 px-4 py-10 text-slate-950">
      <article className="mx-auto max-w-4xl rounded-md bg-white p-6 shadow-sm md:p-10">
        <Link className="text-sm font-semibold text-brand-700 underline" href="/">
          На главную
        </Link>
        <h1 className="mt-6 text-3xl font-black">Политика обработки персональных данных</h1>
        <p className="mt-4 leading-7 text-slate-700">
          Настоящая политика описывает, как сайт автосервиса и автомойки
          «{business.name}» обрабатывает персональные данные пользователей,
          которые оставляют заявку через форму обратной связи.
        </p>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">1. Оператор</h2>
          <p>
            Оператор персональных данных: реквизиты организации уточняются
            владельцем сайта.
          </p>
          <p>Адрес сервиса: {business.address}.</p>
          <p>Телефон для связи: {business.phone}.</p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">2. Какие данные собираются</h2>
          <p>
            При отправке заявки могут обрабатываться: имя, телефон, марка и
            модель автомобиля, выбранная услуга, описание проблемы, удобное время
            для связи или визита, предпочтительный способ связи, технические
            данные запроса для защиты формы от спама.
          </p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">3. Цели обработки</h2>
          <p>
            Данные используются для обработки заявки, связи с пользователем,
            уточнения задачи по автомобилю, согласования времени визита и
            дальнейших действий по сервисному обслуживанию.
          </p>
          <p>Рекламная рассылка через форму заявки не подключается.</p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">4. Правовые основания</h2>
          <p>
            Обработка выполняется на основании согласия пользователя на обработку
            персональных данных и в целях исполнения действий по обращению
            пользователя.
          </p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">5. Передача и хранение</h2>
          <p>
            Заявки сохраняются в базе данных сайта. Для уведомления сотрудников
            могут использоваться Telegram Bot API и SMTP-почта, если эти каналы
            настроены владельцем сайта.
          </p>
          <p>
            Персональные данные не публикуются в открытом доступе и не передаются
            третьим лицам для рекламной рассылки.
          </p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">6. Права пользователя</h2>
          <p>
            Пользователь может запросить уточнение, блокирование или удаление
            своих персональных данных, а также отозвать согласие на обработку,
            направив обращение владельцу сайта по контактному телефону сервиса.
          </p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">7. Защита данных</h2>
          <p>
            В форме используются обязательные чекбоксы согласия, защита от спама,
            серверная валидация данных и ограничение частоты отправки заявок.
            Доступ к странице заявок закрывается паролем администратора.
          </p>
        </section>

        <p className="mt-10 rounded-md bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          Перед публикацией сайта владельцу необходимо заполнить точные реквизиты
          оператора персональных данных и при необходимости согласовать текст с
          юристом.
        </p>
      </article>
    </main>
  );
}
