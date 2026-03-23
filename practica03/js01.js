'use strict'

function convertir_metros(dist){
    return dist * 100;
}

function convertir_pulgadas(dist){
    return dist * 0.0254;
}

function convertir_yardas(dist){
    return dist * 0.9144
}

let x,y,z;

x = 150;
y = 2;
z = 3000;

console.log(convertir_metros(y));
console.log(convertir_metros(x));
console.log(convertir_pulgadas(z));
console.log(convertir_yardas(x));