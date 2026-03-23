'use strict'

let x = 1;
let y = 'patata';

function escribir(x){
    return console.log('x = ',x);
}

(x => console.log('x = ',x))(x);

escribir(x);
escribir(y);