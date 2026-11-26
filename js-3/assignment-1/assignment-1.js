const numbers = [];

for (let i = 0; i < 5; i++) {
  const add = Number(prompt("give a number"));
  numbers.push(add);
}

for (let i = numbers.length - 1; i >= 0; i--) {
  console.log(numbers[i]);
}