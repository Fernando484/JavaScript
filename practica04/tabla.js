'use strict'
const colours = ["Rojo","Verde","Azul","Amarillo","Cian","Magenta","Negro","Blanco","Gris","Naranja"];

function handler(){
    let colour = Math.trunc(colours.length * Math.random());
    console.log(colour);
    let table = document.querySelector("#colours");
    let tr = document.createElement("tr");
    let td = document.createElement("td");
    td.append(colours[colour]);
    tr.append(td);
    table.append(tr);
}

let button = document.querySelector("#add");
button.addEventListener("click", handler);