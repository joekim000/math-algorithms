import { isValidInteger, isCoPrime, lcm } from "./helpers.js";

const form = document.querySelector("#number-form");
const numberInputA = document.querySelector("#user-number-a");
const numberInputB = document.querySelector("#user-number-b");
const outputScreen = document.querySelector("#output-screen");

// Reusable helper to print one paragraph line at a time
function printLine(text) {
  const line = document.createElement("p");
  line.textContent = text;
  outputScreen.append(line);
}

function handleSubmit(event) {
  event.preventDefault();
  outputScreen.innerHTML = ""; // Clears previous run when submitted again

  if (
    !isValidInteger(numberInputA.value) ||
    !isValidInteger(numberInputB.value)
  ) {
    printLine(
      "Not a valid input! Please enter positive integers within range.",
    );
    return;
  }

  const a = Number(numberInputA.value);
  const b = Number(numberInputB.value);

  // 1. Call your helpers and printLine() your step-by-step walkthrough here
  printLine(`Step 1: You entered ${a} and ${b}`);

  numberInputA.value = "";
  numberInputB.value = "";

  printLine(
    `Step 2: Run the Euclidean algorithm to find the greatest common divisor (GCD).`,
  );

  let remainder, a1, b1;
  if (a < b) {
    b1 = a;
    a1 = b;
  } else {
    a1 = a;
    b1 = b;
  }
  do {
    printLine(`${a1} = ${Math.floor(a1 / b1)} * ${b1} + ${a1 % b1}`);
    remainder = a1 % b1;
    a1 = b1;
    b1 = remainder;
  } while (remainder !== 0);
  printLine(`Step 3: The Euclidean algorithm states that ${a1} is the GCD`);

  if (isCoPrime(a,b)) {
    printLine(
      `Step 4: A GCD of 1 states that ${a} and ${b} are co-prime numbers.`,
    );
  } else {
    printLine(
      `Step 4: A GCD other than 1 states that ${a} and ${b} are not co-prime numbers.`,
    );
  }
  printLine(`Step 5: The Lowest Common Multiple (LCM) of ${a} and ${b} is ${lcm(a,b)}.`);
}
form.addEventListener("submit", handleSubmit);

const randomBtn = document.querySelector("#random-btn");

randomBtn.addEventListener("click", () => {
  numberInputA.value = Math.floor(Math.random() * 1000) + 1;
  numberInputB.value = Math.floor(Math.random() * 1000) + 1;
  form.requestSubmit();
});
