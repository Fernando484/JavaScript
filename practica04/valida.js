'use strict'
import { validador } from '../practica03/valida.js';
let password;
function password_handler(){
    try{
        let result, passw;
        passw = document.querySelector("#pasw").value;
        result = validador(passw, 8,2,2,2,1,'@!?');
        valida = document.querySelector("#valida");
        valida.textContent = result;
    }catch(error){
        console.log(error.message);
    }
}
password = document.querySelector("#pasw");
password.addEventListener("change",password_handler)

