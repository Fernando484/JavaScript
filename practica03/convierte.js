'use strict'

function convertir(x, ud){
    let result;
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
        result = 'Error: El parámetro ud no es válido';
    }
    return result;
}

console.log(convertir(1,'cm'));
console.log(convertir(10,'m'));
console.log(convertir(10,'in'));
console.log(convertir(100,'yd'));
console.log(convertir(1,'CM'));
console.log(convertir(1));
console.log(convertir());
console.log(convertir(-1,'yd'));