'use strict'

function buttom01_handler(){
    let p = document.querySelector("#seleccionado");
    p.textContent = "Ha seleccionado las hamburguesas";
}

function buttom02_handler(){
    let p = document.querySelector("#seleccionado");
    p.textContent = "Ha seleccionado las ensaladas";
}

function buttom03_handler(){
    let p = document.querySelector("#seleccionado");
    p.textContent = "Ha seleccionado sándwiches y bocadillos";
}

let a = document.querySelector("#Burguer");
let b = document.querySelector("#Salad");
let c = document.querySelector("#Sandwich");

a.addEventListener("click", buttom01_handler);
b.addEventListener("click", buttom02_handler);
c.addEventListener("click", buttom03_handler);
