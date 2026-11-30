const target = document.querySelector("#target")
let number;
let answer = false;

answer = confirm("Should I calculate the square root?");
if (answer == true){
    number = Number(prompt("Give a number: "));
    if (number <= 0){
        target.innerHTML = "The square root of a negative number is not defined"
    }
    else{
        target.innerHTML = Math.sqrt(number);
    }
}
else{
    target.innerHTML = "The square root is not calculated."
}

