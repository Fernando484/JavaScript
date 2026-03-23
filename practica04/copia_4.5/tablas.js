'use strict'

const lista_menu = [["Hamburguesas", "Hamburguesa de pollo", "BBQ", "Cuarto de libra"],
["Endaladas", "César", "Ensalada de marisco", "Ensalada de atún"],
["Sándwiches y bocadillos", "Bocadillo de chistorra", "Bocadillo de calamares","Sándwich mixto", "Sándwich vegetal"]
];

function add_to_order(event){
    let tr,td,table,content;
    let id = event.target.id;
    let x = id.split(".");
    content = document.querySelector("#content");
    table = document.querySelector("#orders_" + x[0]);
    tr = document.createElement("tr");
    td = document.createElement("td");
    td.append(lista_menu[x[0]][x[1]]);
    tr.append(td);
    table.append(tr);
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
