// 1. Grab the display screen element from HTML
const display = document.getElementById("display");

// 2. Add numbers or operators to the screen
function appendValue(value) {
  display.value += value;
}

// 3. Clear the whole screen
function clearDisplay() {
  display.value = "";
}

// 4. Delete the last character (Backspace)
function deleteLast() {
  display.value = display.value.slice(0, -1);
}

// 5. Solve the math problem!
function calculate() {
  try {
    let expression = display.value;

    // Convert percentage % into /100 division
    expression = expression.replace(/%/g, "/100");

    // Solve math with eval()
    display.value = eval(expression);
  } catch {
    display.value = "Error";
  }
}