// Small interactions for the demonstration shop.
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Add one item to the sample shopping bag.
let bagCount = 0;
const bagCountLabel = document.getElementById("bagCount");
document.querySelectorAll(".add-button").forEach((button) => {
  button.addEventListener("click", () => {
    bagCount += 1;
    bagCountLabel.textContent = bagCount;
    const originalText = button.textContent;
    button.textContent = "ADDED ✓";
    window.setTimeout(() => { button.textContent = originalText; }, 1200);
  });
});

// Simple testimonial switcher.
const quotes = [
  "“The peach vase changed the whole mood of our living room. It feels like golden hour all day long.”",
  "“Beautifully made pieces and thoughtful packaging. Our home feels warmer already.”"
];
let quoteIndex = 0;
const quoteText = document.querySelector(".quote-panel p");
function showQuote(direction) {
  quoteIndex = (quoteIndex + direction + quotes.length) % quotes.length;
  quoteText.textContent = quotes[quoteIndex];
}
document.getElementById("quotePrev").addEventListener("click", () => showQuote(-1));
document.getElementById("quoteNext").addEventListener("click", () => showQuote(1));

// Demo newsletter form: shows a message but does not send/store an email.
document.getElementById("newsletterForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const email = document.getElementById("emailInput");
  document.getElementById("formMessage").textContent =
    `Thank you! ${email.value} has been added to the demo list.`;
  email.value = "";
});
