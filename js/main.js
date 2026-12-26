const startButton = document.querySelector("#startButton");
const welcomeScreen = document.querySelector("#welcomeScreen");
const gameMenu = document.querySelector("#gameMenu");
const featureGrid = document.querySelector("#featureGrid");
const footer = document.querySelector("#footer");
const menuMessage = document.querySelector("#menuMessage");

startButton.addEventListener("click", () => {
  welcomeScreen.classList.add("hidden");
  featureGrid.classList.add("hidden");
  footer.classList.add("hidden");
  gameMenu.classList.remove("hidden");
});

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const messages = {
      play: "Подключение к игровому миру пока недоступно. Следующий этап — создание первой игровой локации.",
      character: "Редактор персонажа появится на следующем этапе разработки.",
      settings: "Настройки пока базовые. Позже здесь появятся звук, графика и управление.",
      about: "LevGPT — браузерная игра в разработке. Сейчас это ранний интерфейсный прототип."
    };
    menuMessage.textContent = messages[button.dataset.action];
  });
});
