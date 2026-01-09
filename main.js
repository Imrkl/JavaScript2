let number1 = prompt("Введите число");

for (let i = 1; i <= number1; i++) {
  if (i == 1) {
    console.log(i + " banana");
  } else {
    console.log(i + " bananas");
  }
} stop

let number2 = prompt("Введите число");
let sum = 0;
for (let i = 1; i <= number2; i++) {
  if (i % 2 == 0) {
    sum = sum + i;
  }
}
console.log(sum);

let number3 = prompt("Введите число");
let power = prompt("Введите степень");
let result = 1;
for (let i = 1; i <= power; i++) {
  result = result * number3;
}
alert(result);