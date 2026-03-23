'use strict'
function buscaArray(array, elemento){
    let result,i,j;
    result = false;
    if(arguments.length !== 2){
        throw new SyntaxError('Error: El número de argumentos debe ser 2');
    }
    if (Array.isArray(array) !== true){
            throw new TypeError('Error: El primer elemento debe ser un array');
    }
    for (i = 0; i<array.length; ++i){
        if (Array.isArray(array[i]) !== true){
            throw new TypeError('Error: El primer elemento debe ser un array de arrays');
        }
    }
    for (i = 0; i<array.length; ++i){
        for(j = 0; j<array[i].length; ++j){
            if (elemento === array[i][j]){
                result = true;
                break;
            }
        }
    }
    return result;
}

try{
    console.log(buscaArray([[8,0],['ppp','ooo']],'ooo'));
}catch(error){
    console.log(error.message);
}