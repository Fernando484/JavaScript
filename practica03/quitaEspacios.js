'use strict'

function quitaEspacios(cadena){
    let j,i;
    j = 0;
    if(cadena === undefined || cadena === null || typeof(cadena) !== "string"){
        throw new TypeError('El parámetro debe ser una cadena de texto');
    }
    // Contar espacios en blaco y hacer un bucle
    for (i = 0; i < cadena.length;++i){
        if(cadena[i]===' '){
            ++j;
        }
    }
    for(i = 0; i < j;++i){
        cadena = cadena.replace(' ','_');
    }
    return cadena
}
try{
    console.log(quitaEspacios('Universidad Rey Juan Carlos'));
}catch(error){
    console.log(error.message);
}
