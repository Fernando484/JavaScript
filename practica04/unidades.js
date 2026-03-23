'use strict'

function parser(cad){
    let result = [];
    result = cad.split(' ');
    result[0] = parseInt(result[0],10);     // Convierte un string a número de la base indicada en el segundo argumento
    return result;
}

function convertir(x, ud){
    let result;
    if (typeof(x) !== 'number' || x < 0){
        throw  new TypeError('Error: x debe ser un número positivo');
    }
    if(arguments.length !== 2){
        throw new SyntaxError('Error: el número de argumentos debe ser 2');
    }
    if(typeof(ud) !== 'string'){
        throw new TypeError('Error: ud debe ser una cadena');
    }
    switch(ud){
        case('m'):
            result = x;
            break;
        case('cm'):
            result = x * 100;
            break;
        case('in'):
            result = x * 0.0254;
            break;
        case('yd'):
            result = x * 0.9144;
            break;            
    }
    if (x === null || x === undefined){
        result = 'Error: Falta el parámetro x';
    }
    else if (x === NaN || x <= 0){
        result = 'Error: El parámetro x debe ser un número positivo';
    }
    else if (ud === null || ud === undefined){
        result = 'Error: No se han indicado las unidades [m,cm,in,yd]';
    }
    else if (ud !== 'm' && ud !== 'cm' && ud !== 'in' && ud != 'yd'){
        result = 'Error: El parámetro ud no es válido [m,cm,in,yd]';
    }
    return result;
}

function handler_m(){
    let p = document.querySelector('#text');
    let content = parser(p.textContent);
    let result = convertir(content[0], 'm');
    let r = document.querySelector('#result');
    r.textContent = result + ' m';
}

function handler_cm(){
    let p = document.querySelector('#text');
    let content = parser(p.textContent);
    let result = convertir(content[0], 'cm');
    let r = document.querySelector('#result');
    r.textContent = result + ' cm';
}

function handler_in(){
    let p = document.querySelector('#text');
    let content = parser(p.textContent);
    let result = convertir(content[0], 'in');
    let r = document.querySelector('#result');
    r.textContent = result + ' in';
}

function handler_yd(){
    let p = document.querySelector('#text');
    let content = parser(p.textContent);
    let result = convertir(content[0], 'yd');
    let r = document.querySelector('#result');
    r.textContent = result + ' yd';
}

let m_ud = document.querySelector('#m');
let cm_ud = document.querySelector('#cm');
let in_ud = document.querySelector('#in');
let yd_ud = document.querySelector('#yd');
m_ud.addEventListener('click', handler_m);
cm_ud.addEventListener('click', handler_cm);
in_ud.addEventListener('click', handler_in);
yd_ud.addEventListener('click', handler_yd);