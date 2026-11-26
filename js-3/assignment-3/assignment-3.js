const dogNames = []

for (let i = 0; i<=5; i++){
    let dogName = prompt("Dog name?: ")
    dogNames.push(dogName)
}
dogNames.sort()
dogNames.reverse()

html = "<ul>"
for (let i = 0; i<=5; i++){
    html += "<li>" + dogNames[i] + "</li>"
}
html += "</ul>"

document.querySelector("#target").innerHTML = html