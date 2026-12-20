const birthdayTitle = document.querySelector(".birthday-title");
const birthdayText = birthdayTitle.textContent;

birthdayTitle.textContent = "";

let letterIndex = 0;

function showBirthdayText() {
    if (letterIndex < birthdayText.length) {
        birthdayTitle.textContent += birthdayText[letterIndex];
        letterIndex++;
        setTimeout(showBirthdayText, 100);
    }
}

showBirthdayText();

const clickMeButton = document.getElementById("click-me");

const welcomeScreen = document.getElementById("welcome-screen");
const surpriseScreen = document.getElementById("surprise-screen");

clickMeButton.addEventListener("click", function() {

    welcomeScreen.style.display = "none";

    surpriseScreen.style.display = "flex";

});
const yesButton = document.getElementById("yes-button");
const cakeScreen = document.getElementById("cake-screen");

yesButton.addEventListener("click", function() {

    surpriseScreen.style.display = "none";

    cakeScreen.style.display = "flex";

});
const cakeButton = document.getElementById("cake-button");

const giftScreen = document.getElementById("gift-screen");

cakeButton.addEventListener("click", function() {

    cakeScreen.style.display = "none";

    giftScreen.style.display = "flex";

});
const wishesButton = document.getElementById("wishes-button");
const wishesScreen = document.getElementById("wishes-screen");

wishesButton.addEventListener("click", function() {
    giftScreen.style.display = "none";
    wishesScreen.style.display = "flex";
});