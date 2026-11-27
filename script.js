
const quotes = [
    '"Life is better with a cup of tea."',
    '"Take a break. Sip some happiness."',
    '"Good conversations begin with good tea."',
    '"A little tea can brighten your day."'
];

let quoteIndex = 0;
const quoteElement = document.getElementById("quote");

function changeQuote() {
    quoteIndex = (quoteIndex + 1) % quotes.length;

    quoteElement.style.opacity = 0;

    setTimeout(function () {
        quoteElement.textContent = quotes[quoteIndex];
        quoteElement.style.opacity = 1;
    }, 400);
}

setInterval(changeQuote, 4000);

quoteElement.style.transition = "opacity 0.4s ease";

const cards = document.querySelectorAll(".menu-card");

cards.forEach(function (card, index) {
    card.style.animation = "slideIn 0.6s ease both";
    card.style.animationDelay = (index * 0.08) + "s";
});

console.log("Welcome to HARI TEA STALL!");
