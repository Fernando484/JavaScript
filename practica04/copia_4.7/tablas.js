'use strict'

const lista_menu = [["Hamburguesas", "Hamburguesa de pollo", "BBQ", "Cuarto de libra"],
["Ensaladas", "César", "Ensalada de marisco", "Ensalada de atún"],
["Sándwiches y bocadillos", "Bocadillo de chistorra", "Bocadillo de calamares","Sándwich mixto", "Sándwich vegetal"]
];

let ordered = [];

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

function add_to_order(event){
    let tr,td_1,td_2,table,list,already_ordered;
    let id = event.target.id;
    let x = id.split(".");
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
        tr = document.createElement("tr");
        td_1 = document.createElement("td");
        td_2 = document.createElement("td");
        td_1.id = "norders_" + x[0] + "_" + x[1];
        td_2.append(lista_menu[x[0]][x[1]]);
        td_1.append(1);
        tr.append(td_1);
        tr.append(td_2);
        table.append(tr);
    }
    else{
        let j = 0;
        while(lista_menu[x[0]][x[1]] !== list[j][1]){
            ++j;
        }
        td_1 = document.querySelector("#norders_" + x[0] + "_" + x[1]);
        td_1.textContent = list[j][0];
    }
}

function create_tables(list){
    if(Array.isArray(list) !== true){
        throw new TypeError("Error: el argumento debe ser un array");
    }
    if(arguments.length !== 1){
        throw new SyntaxError("Error: el número de argumnentos debe ser 1");
    }
    let content = document.querySelector("#content");
    let tr,th,td,div_row,div_col_menu,div_col_orders,table_menu, table_orders,btn,th_orders,tr_orders,td_orders;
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
        th = document.createElement("th");
        th_orders = document.createElement("th");
        tr = document.createElement("tr");
        tr_orders = document.createElement("tr");
        th_orders.append("Pedidos " + list[i][0]);
        tr_orders.append(th_orders);
        table_orders.append(tr_orders);
        th.append(list[i][0]);
        tr.append(th);
        table_menu.append(tr);
        for(let j = 1; j < list[i].length; ++j){
            tr = document.createElement("tr");
            td = document.createElement("td");
            btn = document.createElement("button");
            btn.className = "btn btn-primary";
            btn.id = i + "." + j;
            btn.addEventListener("click", add_to_order);
            btn.append(list[i][j]);
            td.append(btn);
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
create_tables(lista_menu);
