const participants = Number(prompt("Number of participants?: "))
const participantNames = []
for (let i = 0; i<participants; i++){
    add = prompt("Participant " + i + " name?: ")
    participantNames.push(add)
}
participantNames.sort()

let html = "<ol>"
for (let i = 0; i<participants; i++){
    html += "<li>" + participantNames[i] + "</li>"
}
html += "</ol>"

document.querySelector("#target").innerHTML = html
