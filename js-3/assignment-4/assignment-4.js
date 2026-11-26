const numbers = []
let add = 1

while (add != 0){
    add = Number(prompt("enter a number: "))
    numbers.push(add)
}
numbers.sort((a, b) => b - a);

for (i in numbers){
    console.log(numbers[i])
}