// IN THIS SECTION, WE'LL USE SWITCH FOR OPERATOR TO BE SIMPLY, AND MORE READIBLE

const myButton = document.querySelector("button");

const doCalculate = () => {
  let firstNumber, secondNumber, operator, result;

  while (true) {
    // buat infinit loop, selama tidak bertemu break, return atau error, tidak akan berhenti
    firstNumber = Number(prompt("Input the first number."));
    if (!isNaN(firstNumber)) break; // cek apakah firstNumber angka atau bukan dengan memanfaatkan negasi, jika bukan angka, break tidak akan di eksekusi dan akan terjadi loop prompt
    alert("Invalid input.");
  }

  while (true) {
    secondNumber = Number(prompt("Input the second number."));
    if (!isNaN(secondNumber)) break;
    alert("Invalid input.");
  }

  while (true) {
    operator = prompt("Input the operator (+, -, x, /)");
    switch (operator) {
      case "+":
        result = firstNumber + secondNumber;
        break;
      case "-":
        result = firstNumber - secondNumber;
        break;
      case "x":
        result = firstNumber * secondNumber;
        break;
      case "/":
        if (secondNumber === 0) {
          alert("Cannot divide by zero.");
          continue; // apabila terjadi, maka kode akan kembali ke prompt dan kode di bawah pada bagian case "/" tidak akan di eksekusi
        }
        result = (firstNumber / secondNumber).toFixed(2);
        break;
      default:
        alert("Invalid operator");
        continue;
    }
    break;
  }
  alert(`${firstNumber} ${operator} ${secondNumber} = ${result}`);
};

myButton.addEventListener("click", () => {
  doCalculate();
});
