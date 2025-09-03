let displayValue = "";

function appendToDisplay(value) {
  displayValue += value;
  document.getElementById("input").value = displayValue;
}

function clearInput() {
  displayValue = "";
  document.getElementById("input").value = displayValue;
}

function toggleSign() {
  if (displayValue.startsWith("-")) {
    displayValue = displayValue.slice(1);
  } else {
    displayValue = "-" + displayValue;
  }
  document.getElementById("input").value = displayValue;
}

function calculate() {
  try {
    displayValue = eval(displayValue).toString();
    document.getElementById("input").value = displayValue;
  } catch (error) {
    displayValue = "Error";
    document.getElementById("input").value = displayValue;
  }
}
