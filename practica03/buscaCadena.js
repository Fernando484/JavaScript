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

try{
    console.log(busca('a', 'abacada'));
    console.log(busca('patata', 'ollala'));
    //console.log(busca('q'));
    //console.log(busca(16,'xzbzjhb'));
}catch(error){
    console.log(error.message);
}