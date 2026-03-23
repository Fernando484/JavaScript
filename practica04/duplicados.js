'use strict'

const list = ["César", "Hamburguesa de pollo", "BBQ", "Hamburguesa de pollo", "Cuarto de libra","Cuarto de libra","Cuarto de libra"];

function delete_duplicates(list){
    if(arguments.length !== 1){
        throw new SyntaxError("Error: solo debe haber un argumento");
    }
    if(Array.isArray(list) !== true){
        throw new TypeError("Error: el argumento debe ser un array");
    }
    let add_on, element;
    let elements = [];
    for(let i = 0; i < list.length; ++i){
        add_on = false;
        for(let j = 0; j < elements.length; ++j){
            if(list[i] === elements[j][1]){
                add_on = true;
                elements[j][0] +=1 ;
            }
        }
        if(add_on === false){
            element = [1, list[i]];
            elements.push(element);
        }
    }
    return elements;
}

try{
    console.log(delete_duplicates(list));
}catch(error){
    console.log(error.message);
}