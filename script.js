
document.addEventListener("DOMContentLoaded", () => {
  const enterButton = document.getElementById("enterButton");
  const welcomeScreen = document.getElementById("welcomeScreen");
  const scrapbookDesk = document.getElementById("scrapbookDesk");

  if (enterButton) {
    enterButton.addEventListener("click", () => {
      welcomeScreen.classList.add("leaving");

      setTimeout(() => {
        welcomeScreen.hidden = true;
        scrapbookDesk.hidden = false;
        scrapbookDesk.classList.add("appearing");
      }, 700);
    });
  }
  const surpriseButton = document.getElementById("surpriseButton");
  const surpriseMessage = document.getElementById("surpriseMessage");

  if (surpriseButton && surpriseMessage) {
    surpriseButton.addEventListener("click", () => {
      surpriseMessage.hidden = false;
      surpriseButton.textContent = "A little message for you ♡";
    });
  }
});
