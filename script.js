// DOM queries
const factText = document.querySelector("#tennis-fact");
const factButton = document.querySelector("#fact-button");

const cycleText = document.querySelector("#cycle-explanation");
const cycleButton = document.querySelector("#cycle-button");

const modeButton = document.querySelector("#mode-button");
const page = document.querySelector("body");


// Interactive tennis facts
let factNumber = 0;

function changeFact() {
  factNumber = factNumber + 1;

  if (factNumber === 1) {
    factText.textContent =
      "In 1972, Billie Jean King received $10,000 for winning the US Open, while the men's winner received $25,000.";
  }

  else if (factNumber === 2) {
    factText.textContent =
      "The US Open introduced equal prize money in 1973.";
  }

  else if (factNumber === 3) {
    factText.textContent =
      "In the 2024 research data, the WTA-to-ATP prize money ratio at the Auckland Open was only 40%.";
  }

  else {
    factText.textContent =
      "All four Grand Slam tournaments offer equal prize money to male and female players.";

    factNumber = 0;
  }
}

if (factButton) {
  factButton.addEventListener("click", changeFact);
}


// Expandable explanation
function toggleCycle() {
  if (cycleText.style.display === "none") {
    cycleText.style.display = "block";
    cycleButton.textContent = "Hide Explanation";
  }

  else {
    cycleText.style.display = "none";
    cycleButton.textContent = "Explore the Cycle";
  }
}

if (cycleButton) {
  cycleButton.addEventListener("click", toggleCycle);
}


// Light and dark mode
function toggleMode() {
  page.classList.toggle("dark-mode");

  if (page.classList.contains("dark-mode")) {
    modeButton.innerHTML = "☀";
  }

  else {
    modeButton.innerHTML = "☾";
  }
}

if (modeButton) {
  modeButton.addEventListener("click", toggleMode);
}