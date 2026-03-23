'use strict'

const lista_menu = [["Hamburguesas", "Hamburguesa de pollo", "BBQ", "Cuarto de libra"],
["Ensaladas", "César", "Ensalada de marisco", "Ensalada de atún"],
["Sándwiches y bocadillos", "Bocadillo de chistorra", "Bocadillo de calamares","Sándwich mixto", "Sándwich vegetal"]
];

const lista_light = [["Hamburguesas"],
["Ensaladas", "César", "Ensalada de marisco", "Ensalada de atún"],
["Sándwiches y bocadillos", "Sándwich vegetal"]];

let ordered = [];
let sold_out = [];
let simula_agotados = 1;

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

function find_ordered(list, element){
    if (Array.isArray(list) === false){
        throw new TypeError("Error: el argumento debe ser un array");
    }
    let i;
    for (i = 0; i < list.length; ++i){
        if (element === list[i]){
            break;
        }
    }
    return i;
}

function delete_orders(event){
    let id,find,x,td_1,list,tr,i;
    id = event.target.id;
    find = false;
    x = id.split("-");
    x = x[1].split(".");
    i = find_ordered(ordered, lista_menu[x[0]][x[1]]);
    ordered.splice(i,1); // Elimina 1 elemento en la posición del índice find
    for (let k = 0; k < ordered.length; ++k){                       // Encontrar si el elemento existe en los pedidos o si es 0
        if (lista_menu[x[0]][x[1]] === ordered[k]){                     
            find = true;
            break;
        }
    }
    console.log("ordered", ordered);
    list = delete_duplicates(ordered); // Cuenta el número de elementos duplicados y los mete en una lista
    console.log("lista1 : ", list);
    console.log(find, i);
    if (find === false){
        console.log("Borrar");
        tr = document.querySelector("#orders_" + x[0] + "_" + x[1]);
        tr.remove();
    }
    else{
        let j = 0;
        while(lista_menu[x[0]][x[1]] !== list[j][1]){   // Busca la posición del elemento para ver el número de pedidos de ese elemento
            ++j;
        }
        td_1 = document.querySelector("#norders_" + x[0] + "_" + x[1]);
        td_1.textContent = list[j][0];
    }   
}

function is_sold_out(element){
    let result = false;
    for (let i = 0; i < sold_out.length; ++i){
        if (element === sold_out[i]){
            result = true;
            break;
        }
    }
    return result;
}

function count_products(list){
    let count = 0;
    for (let i = 0; i < list.length; ++i){
        count += list[i].length - 1;
    }
    return count;
}

function disable(identifier){
    let x,element,img,p;
    x = identifier.split("_");
    element = document.querySelector("#btn_" + x[0] + "_" + x[1]);
    element.classList.add("disabled");
    img = document.querySelector("#img_" + x[0] + "_" + x[1]);
    img.classList.add("disabled");
    img.src = "images/productos/agotado.png"
    p = document.querySelector("#agotados");
    p.textContent = "Se ha agotado " + lista_menu[x[0]][x[1]];
}

function add_to_order(event){
    let tr,td_1,td_2,table,list,already_ordered,light,btn,category,product;
    let id = event.target.id;
    let x = id.split("_");
    if (simula_agotados !== 0 && sold_out.length < count_products(lista_menu)){
        category = Math.trunc(lista_menu.length * Math.random());
        product = Math.trunc((lista_menu[category].length -1) * Math.random()) + 1;
        while(is_sold_out(lista_menu[category][product]) === true){
            category = Math.trunc(lista_menu.length * Math.random());
            product = Math.trunc((lista_menu[category].length - 1) * Math.random()) + 1;
        }
        sold_out.push(lista_menu[category][product]);
        disable(category + "_" + product);

    }
    if (x.length > 2 && x[0] === "img"){    //Elimina el prefijo img_
        x[0] = x [1];
        x[1] = x [2];
    }
    if (x.length > 2 && x[0] === "btn"){    //Elimina el prefijo btn_
        x[0] = x [1];
        x[1] = x [2];
    }
    table = document.querySelector("#orders_" + x[0]);
    already_ordered = false;
    for(let i = 0; i < ordered.length; ++i){
        if(ordered[i] === lista_menu[x[0]][x[1]]){
            already_ordered = true;
            break;
        }
    }
    ordered.push(lista_menu[x[0]][x[1]]);
    list = delete_duplicates(ordered);
    if (already_ordered === false){
        light = find_element(lista_light, lista_menu[x[0]][x[1]]);
        tr = document.createElement("tr");
        tr.id = "orders_" + x[0] + "_" + x[1];
        btn = document.createElement("button");
        btn.append("borrar");
        btn.id = "del-" + x[0] + "." + x[1];
        td_1 = document.createElement("td");
        td_2 = document.createElement("td");
        if (light === false){
            td_1.className = "no-light";
            td_2.className = "no-light";
            btn.className = "no-light";
        }
        td_1.id = "norders_" + x[0] + "_" + x[1];
        td_2.append(lista_menu[x[0]][x[1]]);
        td_1.append(1);
        tr.append(td_1);
        tr.append(td_2);
        tr.append(btn);
        btn.addEventListener("click", delete_orders);
        table.append(tr);
    }
    else{
        let j = 0;
        while(lista_menu[x[0]][x[1]] !== list[j][1]){   // Busca la posición del elemento para ver el número de pedidos de ese elemento
            ++j;
        }
        td_1 = document.querySelector("#norders_" + x[0] + "_" + x[1]);
        td_1.textContent = list[j][0];
    }
}

function find_element(list, element){
    let find = false;
    if (Array.isArray(list) === false){
        throw new TypeError("Error: el argumento list debe ser un array");
    }
    for (let i = 0; i < list.length; ++i){
        if (Array.isArray(list[i]) === false){
            throw new TypeError("Error: los elementos de list deben ser arrays");
        }
        for (let j = 0; j < list[i].length; ++j){
            if (element === list[i][j]){
                find = true;
                break;
            }
        }
        if(find === true){
            break;
        }
    }
    return find;
} 

function change_products_display(){
    let no_ligth;
    no_ligth = document.querySelectorAll(".no-light");
    for (let product of no_ligth){
        product.classList.toggle("hidden");
    }
}

function change_button(event){
    let id, btn;
    id = event.target.id;
    btn = document.querySelector("#" + id);
    if (btn.textContent === "Mostrar productos light"){
        btn.textContent = "Mostrar todo";
    }
    else if(btn.textContent === "Mostrar todo"){
        btn.textContent = "Mostrar productos light";
    }
    change_products_display();
}

function create_button(){
    let btn,content,div_row,div_col;
    btn = document.createElement("button");
    btn.id = "btn_selector";
    btn.className = "btn btn-primary";
    btn.append("Mostrar productos light");
    content = document.querySelector("#content");
    div_row = document.createElement("div");
    div_row.className = "row";
    div_col = document.createElement("div");
    div_col.className = "col-md-4";
    div_col.append(btn);
    div_row.append(div_col);
    content.append(div_row);
    btn.addEventListener("click", change_button);
}

function create_tables(list){
    if(Array.isArray(list) !== true){
        throw new TypeError("Error: el argumento debe ser un array");
    }
    if(arguments.length !== 1){
        throw new SyntaxError("Error: el número de argumnentos debe ser 1");
    }
    let content = document.querySelector("#content");
    let tr,th,td,div_row,div_col_menu,div_col_orders,table_menu, table_orders,btn,th_orders,tr_orders,img_logo,img_product,light;
    for(let i = 0; i < list.length; ++i){
        if(Array.isArray(list[i]) !== true){
            throw new TypeError("Error: el argumento debe ser un array que contenga otros arrays");
        }
        if(list[i].length < 2){
            throw new SyntaxError("Error: las sublistas deben contener al menos dos elementos");
        }
        div_row = document.createElement("div");
        div_row.className = "row justify-content-center";
        div_col_menu = document.createElement("div");
        div_col_menu.className = "col-md-6";
        div_col_orders = document.createElement("div");
        div_col_orders.className = "col-md-6";
        table_menu = document.createElement("table");
        table_orders = document.createElement("table");
        table_orders.className = "table table-striped table-bordered";
        table_orders.id = "orders_" + i;
        img_logo = document.createElement("img");
        img_logo.src = "./images/logos/" + list[i][0] + ".png";
        th = document.createElement("th");
        th_orders = document.createElement("th");
        tr = document.createElement("tr");
        tr_orders = document.createElement("tr");
        th_orders.append("Pedidos " + list[i][0]);
        tr_orders.append(th_orders);
        table_orders.append(tr_orders);
        th.append(list[i][0]);
        th.append(img_logo);
        tr.append(th);
        table_menu.append(tr);
        for(let j = 1; j < list[i].length; ++j){
            try{
                light = find_element(lista_light, list[i][j]);
            }
            catch(error){
                console.log(error.message);
            }
            img_product = document.createElement("img");
            img_product.src = "./images/productos/" + list[i][j] + ".png";
            img_product.id = "img_" + i + "_" + j;
            img_product.addEventListener("click", add_to_order);
            img_product.className = "no-light";
            tr = document.createElement("tr");
            td = document.createElement("td");
            btn = document.createElement("button");
            btn.className = "btn btn-primary no-light";
            btn.id = "btn_" + i + "_" + j;
            if (light === true){
                img_product.className = "light";
                btn.className = "btn btn-primary ligth";
            }
            btn.addEventListener("click", add_to_order);
            btn.append(list[i][j]);
            td.append(btn);
            td.append(img_product);
            tr.append(td);
            table_menu.append(tr);
        }
        div_col_menu.append(table_menu);
        div_col_orders.append(table_orders);
        div_row.append(div_col_menu);
        div_row.append(div_col_orders);
        content.append(div_row);
    }
}

create_button();
create_tables(lista_menu);
