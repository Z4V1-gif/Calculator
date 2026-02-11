const calculatorButtons = document.querySelectorAll(".number");
const totalElement = document.querySelector(".total");
const operatorButtons = document.querySelectorAll(".operator");
const resetButton = document.getElementById("reset");

let currentInput = "";

function resetTotal() {
  currentInput = "";
  totalElement.textContent = "";
}

function updateTotal() {
  totalElement.textContent = total.toFixed(2);
}

calculatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const number = button.textContent;
    // const numberText = button.querySelector(".number").textContent;
    currentInput += number;

    totalElement.textContent = currentInput;
  });
});

resetButton.addEventListener("click", resetTotal);
