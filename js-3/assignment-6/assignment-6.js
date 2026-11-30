const target = document.querySelector("#target");
let numberList = [];
let rollValue = 0;
do {
    rollValue = roll();
} while (rollValue != 6);

for (let i = 0; i < numberList.length; i++){
    target.innerHTML += "<li>" + numberList[i] + "</li>"
}

function roll(){
    let rollValue = Math.floor(Math.random()*6) + 1;
    numberList.push(rollValue)
    return rollValue;
}