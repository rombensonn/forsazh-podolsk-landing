const FORSAZH_PHONE = "79055354224";

function buildWhatsappText(form) {
  const data = new FormData(form);
  const lines = [
    "Здравствуйте. Хочу оставить заявку в автосервис Форсаж.",
    `Имя: ${data.get("name") || ""}`,
    `Телефон: ${data.get("phone") || ""}`,
    `Автомобиль: ${data.get("car") || ""}`,
    `Услуга: ${data.get("service") || ""}`,
    `Описание: ${data.get("problem") || ""}`,
    `Удобное время: ${data.get("time") || ""}`,
    `Способ связи: ${data.get("method") || ""}`
  ];

  return lines.join("\n");
}

document.querySelectorAll(".js-lead-form").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (form.company && form.company.value) {
      return;
    }

    if (!form.reportValidity()) {
      return;
    }

    const text = encodeURIComponent(buildWhatsappText(form));
    const note = form.querySelector(".js-form-note");

    window.open(`https://wa.me/${FORSAZH_PHONE}?text=${text}`, "_blank", "noopener,noreferrer");

    if (note) {
      note.textContent =
        "Открыли WhatsApp с данными заявки. Отправьте сообщение, и с вами свяжутся для уточнения деталей.";
    }
  });
});
