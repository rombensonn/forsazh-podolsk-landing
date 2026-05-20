import type { Metadata } from "next";
import Link from "next/link";
import { business } from "@/lib/business";

export const metadata: Metadata = {
  title: "Согласие на обработку персональных данных",
  description:
    "Согласие пользователя на обработку персональных данных при отправке заявки на сайте Форсаж.",
  robots: {
    index: true,
    follow: true
  }
};

export default function ConsentPage() {
  return (
    <main className="bg-slate-50 px-4 py-10 text-slate-950">
      <article className="mx-auto max-w-4xl rounded-md bg-white p-6 shadow-sm md:p-10">
        <Link className="text-sm font-semibold text-brand-700 underline" href="/">
          На главную
        </Link>
        <h1 className="mt-6 text-3xl font-black">
          Согласие на обработку персональных данных
        </h1>
        <p className="mt-4 leading-7 text-slate-700">
          Отправляя заявку на сайте автосервиса и автомойки «{business.name}»,
          пользователь свободно, своей волей и в своем интересе дает согласие на
          обработку персональных данных.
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
          <h2 className="text-2xl font-bold text-slate-950">2. Перечень данных</h2>
          <p>
            Согласие распространяется на имя, телефон, сведения об автомобиле,
            выбранную услугу, описание проблемы, удобное время для связи или
            визита, предпочтительный способ связи и технические данные отправки
            формы.
          </p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">3. Цель обработки</h2>
          <p>
            Цель обработки - прием и обработка заявки, обратная связь с
            пользователем, уточнение задачи по автомобилю, согласование времени
            визита и дальнейших действий по сервисному обслуживанию.
          </p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">4. Действия с данными</h2>
          <p>
            Оператор может выполнять сбор, запись, систематизацию, накопление,
            хранение, уточнение, использование, передачу сотрудникам или
            подключенным сервисам уведомлений, блокирование, удаление и
            уничтожение персональных данных.
          </p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">5. Срок действия и отзыв</h2>
          <p>
            Согласие действует до достижения целей обработки или до его отзыва
            пользователем. Пользователь может отозвать согласие, обратившись к
            владельцу сайта по контактному телефону сервиса.
          </p>
        </section>

        <section className="mt-8 space-y-4 leading-7 text-slate-700">
          <h2 className="text-2xl font-bold text-slate-950">6. Без рекламной рассылки</h2>
          <p>
            Настоящее согласие не включает согласие на рекламную рассылку. Форма
            используется для обработки заявки на услуги автосервиса и автомойки.
          </p>
        </section>

        <p className="mt-10 rounded-md bg-slate-50 p-4 text-sm leading-6 text-slate-600">
          Перед публикацией сайта владельцу необходимо заполнить точные реквизиты
          оператора персональных данных.
        </p>
      </article>
    </main>
  );
}
