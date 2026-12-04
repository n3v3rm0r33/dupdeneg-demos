// Довгі відгуки згорнуті до однакової висоти; кнопка розгортає повний текст.
for (const text of document.querySelectorAll(".review-text")) {
  if (text.scrollHeight <= text.clientHeight + 2) continue;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "review-more";
  button.textContent = "Читати повністю";
  button.setAttribute("aria-expanded", "false");
  button.addEventListener("click", () => {
    const open = text.classList.toggle("is-open");
    button.textContent = open ? "Згорнути" : "Читати повністю";
    button.setAttribute("aria-expanded", String(open));
  });
  text.after(button);
}
