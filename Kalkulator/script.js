const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");
let currentInput = "";
let resetNext = false;

buttons.forEach(button => {
  button.addEventListener("click", () => {
    const value = button.textContent;

    if (value === "AC") {
      currentInput = "";
      display.textContent = "0";
    } else if (value === "=") {
      try {
        currentInput = currentInput
          .replace(/×/g, "*")
          .replace(/÷/g, "/");
        let result = eval(currentInput);

        // 🔹 sprawdzamy dzielenie przez zero
        if (result === Infinity || result === -Infinity) {
          display.textContent = "Błąd";
          currentInput = "";
          resetNext = true;
        } else if (isNaN(result)) {
          display.textContent = "Błąd";
          currentInput = "";
          resetNext = true;
        } else {
          display.textContent = result;
          currentInput = result.toString();
          resetNext = true;
        }

      } catch {
        display.textContent = "Błąd";
        currentInput = "";
      }
    } else {
      if (display.textContent === "0" || resetNext) {
        display.textContent = value;
        resetNext = false;
      } else {
        display.textContent += value;
      }
      currentInput = display.textContent;
    }
  });
});