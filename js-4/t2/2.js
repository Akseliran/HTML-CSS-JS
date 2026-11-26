const target = document.querySelector("#target");

target.classList.add("My-list");
const items = ["First item", "Second item", "Third item"];
for (const text of items){
    const li = document.createElement("li");
    li.textContent = text;
    target.appendChild(li);
}
target.children[1].classList.add("my-item");