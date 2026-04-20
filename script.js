const galleryImages = document.querySelectorAll("[data-fallback]");

function applyFallback(image) {
  const fallbackSrc = image.dataset.fallback;

  if (fallbackSrc && image.getAttribute("src") !== fallbackSrc) {
    image.setAttribute("src", fallbackSrc);
  }
}

galleryImages.forEach((image) => {
  image.addEventListener("error", () => applyFallback(image));

  if (image.complete && image.naturalWidth === 0) {
    applyFallback(image);
  }
});

const leadForm = document.getElementById("lead-form");
const formNote = document.getElementById("form-note");

if (leadForm && formNote) {
  leadForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(leadForm);
    const name = String(formData.get("name") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || !phone || !message) {
      formNote.textContent = "Заполните имя, телефон и описание задачи.";
      formNote.classList.remove("is-success");
      formNote.classList.add("is-error");
      return;
    }

    const subject = encodeURIComponent("Заявка с сайта AdamLED");
    const body = encodeURIComponent(
      [
        `Имя: ${name}`,
        `Телефон: ${phone}`,
        "",
        "Описание задачи:",
        message,
      ].join("\n")
    );

    formNote.textContent =
      "Почтовый клиент подготовлен. Если окно не открылось, напишите на ipkatsaev@yandex.ru.";
    formNote.classList.remove("is-error");
    formNote.classList.add("is-success");

    window.location.href = `mailto:ipkatsaev@yandex.ru?subject=${subject}&body=${body}`;
  });
}
