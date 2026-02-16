const calculatorButtons = document.querySelectorAll(".number");
const totalElement = document.querySelector(".total");
const operatorButtons = document.querySelectorAll(".operator");
const resetButton = document.getElementById("reset");

let currentInput = ""; // Das, was gerade getippt wird
let memoryValue = null; // Die erste Zahl / das Zwischenergebnis
let currentOperator = null; // Der gewählte Operator (+, -, *, /)

function resetTotal() {
  currentInput = "";
  memoryValue = null;
  currentOperator = null;
  totalElement.textContent = "0";

  const listElement = document.querySelector(".calculator-list");
  if (listElement) {
    listElement.innerHTML = "";
  }
}

// ZAHLEN-BUTTONS (inkl. Live-Rechnung)
calculatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    currentInput += button.textContent;

    // Wenn wir bereits eine Zahl im Speicher und einen Operator haben -> LIVE RECHNEN
    if (memoryValue !== null && currentOperator !== null) {
      const tempSecondValue = parseFloat(currentInput);
      let liveResult = 0;

      if (currentOperator === "+") liveResult = memoryValue + tempSecondValue;
      else if (currentOperator === "-")
        liveResult = memoryValue - tempSecondValue;
      else if (currentOperator === "*")
        liveResult = memoryValue * tempSecondValue;
      else if (currentOperator === "/") {
        liveResult =
          tempSecondValue !== 0 ? memoryValue / tempSecondValue : "Fehler";
      }
      totalElement.textContent = liveResult;
    } else {
      // Ansonsten einfach die aktuelle Zahl anzeigen
      totalElement.textContent = currentInput;
    }
  });
});

// OPERATOR-BUTTONS
operatorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const clickedOperator = button.textContent;

    // Falls noch gar nichts eingegeben wurde
    if (currentInput === "" && memoryValue === null) return;

    if (currentInput !== "") {
      if (memoryValue === null) {
        // Erste Zahl der Rechnung festschreiben
        memoryValue = parseFloat(currentInput);
      } else if (currentOperator !== null) {
        // Das letzte Live-Ergebnis wird zum neuen festen Speicherwert
        const secondValue = parseFloat(currentInput);
        const wertVorher = memoryValue;
        const operatorZeichen = currentOperator;
        const wertEingabe = parseFloat(currentInput);

        if (currentOperator === "+") memoryValue += secondValue;
        else if (currentOperator === "-") memoryValue -= secondValue;
        else if (currentOperator === "*") memoryValue *= secondValue;
        else if (currentOperator === "/") {
          if (secondValue !== 0) memoryValue /= secondValue;
        }

        const rechnungsZeile =
          wertVorher +
          " " +
          operatorZeichen +
          " " +
          wertEingabe +
          " = " +
          memoryValue;
        addToHistory(rechnungsZeile);
      }
    }

    if (clickedOperator === "=") {
      currentOperator = null;
      totalElement.textContent = memoryValue; // Endergebnis fixieren
      currentInput = memoryValue.toString(); // Ermöglicht Weiterrechnen mit Ergebnis
      memoryValue = null;
    } else {
      currentOperator = clickedOperator;
      currentInput = ""; // Input leeren für die nächste Zahl
    }
  });
});

// RESET-BUTTON
resetButton.addEventListener("click", resetTotal);

function addToHistory(calculation) {
  const item = document.createElement("div");
  // Textinhalt setzen
  item.textContent = calculation;
  // Styling
  item.style.padding = "5px";
  item.style.borderBottom = "1px solid #ccc";

  // RICHTIGER Name der Liste aus deinem HTML
  const listElement = document.querySelector(".calculator-list");

  if (listElement) {
    listElement.appendChild(item);
    // Automatisches Scrollen nach unten
    listElement.scrollTop = listElement.scrollHeight;
  }
}
