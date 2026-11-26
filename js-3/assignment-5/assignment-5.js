const list = []
let repeated = false
while(!repeated){
    const add = Number(prompt("Add a number: "));
    if (list.includes(add)){
        alert("list already contains number" +  add);
        repeated = true;
    }
    else{
        list.push(add);
    }
}

list.sort((a, b) => a - b);

for (const n of list){
    console.log(n);
}