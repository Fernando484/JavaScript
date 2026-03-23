'use strict'
function busca(cad1, cad2){
    let x = 0;
    if(arguments.length !== 2){
        throw new SyntaxError('Error: El número de argumentos debe ser 2');
    }
    if(typeof(cad1) !== 'string' || typeof(cad2) !== 'string'){
        throw new TypeError('Error: Los parámetros deben de ser cadenas');
    }
    if(cad1.length !== 1){
        throw new SyntaxError('Error: La primera cadena debe ser de longitud 1');
    }
    for(let i = 0; i < cad2.length;++i){
        if(cad2[i] === cad1){
            x += 1;
        }
    }
    return x;
}

export function validador(contr, long, n_minus, n_mayus, n_dig, n_exp, cad_exp){
    if(arguments.length !== 7){
        throw new SyntaxError('Error: El número de argumentos debe ser 7');
    }
    if (typeof(contr) !== 'string' || typeof(long) !== 'number' || typeof(n_minus) !== 'number' || typeof(n_mayus) !=='number' || typeof(n_dig) !== 'number'
        || typeof(n_exp) !== 'number' || typeof(cad_exp) !== 'string'){
            throw new TypeError('Los parámetros no son correctos, deben ser [cadena,número,número,número,número,cadena]')
    };
    if (n_minus < 0 || long < 0 || n_mayus < 0 || n_dig < 0 || n_exp < 0 || isNaN(n_minus) || isNaN(long)|| isNaN(n_mayus)|| isNaN(n_dig) || isNaN(n_exp) ){
        throw new RangeError('Los números deben ser valores positivos')
    }
    let i,j,k,l,x,cad,valida,result;
    const mayusculas = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
    const minusculas = 'abcdefghijklmnñopqrstuvwxyz';
    const digitos = '0123456789';
    i = 0;
    j = 0;
    k = 0;
    l = 0;
    valida = true;
    cad = mayusculas + minusculas + digitos + cad_exp + 'áéíóúÁÉÍÓÚäëïöüÄËÏÖÜ';
    for(x = 0; x < mayusculas.length; ++x){
        i += busca(mayusculas[x], contr);
    }
    
    for(x = 0; x < minusculas.length; ++x){
        j += busca(minusculas[x], contr);
    }
    for(x = 0; x < digitos.length; ++x){
        k += busca(digitos[x], contr);
    }
    for(x = 0; x < cad_exp.length; ++x){
        l += busca(cad_exp[x], contr);
    }
    for(x = 0; x < contr.length; ++x){
        if (busca(contr[x], cad) === 0){
            valida = false;
            break;
        }
    }
    if (i >= n_minus && j >= n_mayus && k >= n_dig && l >= n_exp && contr.length >= long && valida === true){
        result = 'ok';
    }
    else if (contr.length < long){
        result = 'Error: La contraseña debe tener al menos ' + long + ' caracteres';
    }
    else if(i < n_mayus){
        result = 'Error: La contraseña debe tener al menos ' + n_mayus+ ' mayúsculas';
    }
    else if(j < n_minus){
        result = 'Error: La contraseña debe tener al menos ' + n_minus + ' minúsculas';
    }
    else if(k < n_dig){
        result = 'Error: La contraseña debe tener al menos ' + n_dig + ' dígitos';
    }
    else if(l < n_exp){
        result = 'Error: La contraseña debe tener al menos ' + n_exp + ' caracteres expeciales';
    }
    else if(valida !== true){
        result = 'Error: La contraseña contiene caracteres no válidos'
    }
    return result
}

try{
    console.log(validador('PaTataú012@',8,2,2,2,1,'@!?'));
}catch(error){
    console.log(error.message);
}