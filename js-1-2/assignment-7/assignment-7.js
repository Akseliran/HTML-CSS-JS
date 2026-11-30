const target = document.querySelector("#target");
let dicevalue = 0;
let num = Number(prompt("How many dice rolls?"));

for (let i = 0; i<num; i++){
    let roll = Math.floor(Math.random() * 6) + 1;
    dicevalue += roll;

}

target.innerHTML = "Sum of dice " + dicevalue;