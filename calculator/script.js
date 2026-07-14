function calculate() {
  let num1 = Number(document.getElementById("number1").value);
  let num2 = Number(document.getElementById("number2").value);
  let optr = document.getElementById("optr").value;
  let result = 0;
  switch (optr) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num1 / num2;
      break;
  }
  console.log(result);
  document.getElementById("result").value = result;
}
