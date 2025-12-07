let table = document.getElementById("tableMultiplication");
let h = "<tr><th></th>";
for (let i = 1; i <= 9; i++) {
    h += "<th>" + i + "</th>";
}
h+= "</tr>";

table.innerHTML += h;
for (let i = 1; i <= 9; i++) {
    let row = "<tr>";
    row += "<th>" + i + "</th>"; 
    for (let j = 1; j <= 9; j++) {
        row += "<td>" + (i * j) + "</td>";
    }

    row += "</tr>";

    table.innerHTML += row;
}
