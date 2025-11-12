
let expressionEl = document.getElementById("expression");
let resultEl = document.getElementById("result");
let displayEl = document.getElementById("display");
let expression = "";

function append(value) {
  if (expression === "0") expression = "";
  expression += value;
  expressionEl.innerText = expression;
  displayEl.classList.remove("show-result"); // sembunyikan hasil ketika mengetik lagi
}

function clearDisplay() {
  expression = "0";
  expressionEl.innerText = "0";
  resultEl.innerText = "= 0";
  displayEl.classList.remove("show-result");
}

function delChar() {
  expression = expression.slice(0, -1);
  if (expression === "") expression = "0";
  expressionEl.innerText = expression;
  displayEl.classList.remove("show-result");
}

function calculate() {
  try {
    let result = eval(expression.replace("÷", "/").replace("×", "*"));
    resultEl.innerText = "= " + result.toLocaleString("id-ID");
    displayEl.classList.add("show-result"); // tampilkan hasil
  } catch {
    resultEl.innerText = "= Error";
    displayEl.classList.add("show-result");
  }
}