let number1, number2, number3, sum, product, average;

number1 = parseInt(prompt("Enter the first integer"));
number2 = parseInt(prompt("Enter the second integer"));
number3 = parseInt(prompt("Enter the third integer"));

sum = number1+number2+number3;
product=number1*number2*number3;
average=sum/3;

document.querySelector("#target").innerHTML = "Sum: " + sum + "<br/>" + " Product: " + product + "<br/>" + " Average: " + average;
