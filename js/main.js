const startButton = document.querySelector("#startButton");
const hint = document.querySelector("#hint");

startButton.addEventListener("click", () => {
  hint.textContent = "Игровой мир ещё создаётся. Следующий этап — выбор жанра и разработка игрового процесса.";
  startButton.textContent = "Скоро";
  startButton.disabled = true;
  startButton.setAttribute("aria-disabled", "true");
});
