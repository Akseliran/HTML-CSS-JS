

const name = prompt("Enter your name: ");
var house = (Math.random()*4);

if (house < 1){
    house = "Gryffindor"
} ;
if (house < 2){
    house = "Slytherin"
};
if (house < 3){
    house = "Hufflepuff"
};
if (house < 4){
    house = "Ravenclaw"
};

document.querySelector("#target").innerHTML = name + ", you are " + house + ".";