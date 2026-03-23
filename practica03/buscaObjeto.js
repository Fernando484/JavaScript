'use strict'

function crea_antena(h, p, g){
    if(typeof(h) !== 'number' || typeof(p) !== 'number' || typeof(g) !== 'number'){
        throw TypeError('Los parámetros de entrada deben ser números');
    }
    if(h<0 ||p<0){
        throw new Error("La altura y la potencia deben ser positivas");
        
    }
    let antena={altura:h, potencia:p, ganancia:g};
    return antena;
}

function busca(objeto, parámetro){
    let x = [];
    let clave, claves;
    if(arguments.length !== 2){
        throw new SyntaxError('Error: El número de argumentos debe ser 2');
    }
    if (Array.isArray(objeto) !== true){
        throw TypeError('Error: El primer elemento debe ser un array');
    }
    for(let i = 0; i<objeto.length; ++i){
        claves = Object.keys(objeto[i]);
        for(clave of claves){
            if(parámetro === objeto[i][clave]){
                x.unshift(objeto[i]);
            }
        }
    }
    return x;
}

try{
    let a,a1,a2,a3,a4;
    a1 =crea_antena(10,1,4);
    a2 = crea_antena(5,0.5,0);
    a3 = crea_antena(12.36,1,7);
    a4 = crea_antena(6,0.25,5);
    a = [a1,a2,a3,a4];
    console.log(busca(a,10));
}catch(error){
    console.log(error.message);
}