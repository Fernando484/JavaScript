'use strict'

const lista_menu = [["Hamburguesas", "Hamburguesa de pollo", "BBQ", "Cuarto de libra"],
["Endaladas", "César", "Ensalada de marisco", "Ensalada de atún"],
["Sándwiches y bocadillos", "Bocadillo de chistorra", "Bocadillo de calamares","Sándwich mixto", "Sándwich vegetal"]
];

function create_tables(list){
    if(Array.isArray(list) !== true){
        throw new TypeError("Error: el argumento debe ser un array");
    }
    if(arguments.length !== 1){
        throw new SyntaxError("Error: el número de argumnentos debe ser 1");
    }
    let content = document.querySelector("#content");
    let tr,th,td,div_row,div_col,table;
    for(let i = 0; i < list.length; ++i){
        if(Array.isArray(list[i]) !== true){
            throw new TypeError("Error: el argumento debe ser un array que contenga otros arrays");
        }
        if(list[i].length < 2){
            throw new SyntaxError("Error: las sublistas deben contener al menos dos elementos");
        }
        div_row = document.createElement("div");
        div_row.className = "row justify-content-center";
        div_col = document.createElement("div");
        div_col.className = "col-md-6";
        table = document.createElement("table");
        table.className = "table table-striped table-bordered";
        th = document.createElement("th");
        tr = document.createElement("tr");
        th.append(list[i][0]);
        tr.append(th);
        table.append(tr);
        for(let j = 1; j < list[i].length; ++j){
            tr = document.createElement("tr");
            td = document.createElement("td");
            td.append(list[i][j]);
            tr.append(td);
            table.append(tr);
        }
        div_col.append(table);
        div_row.append(div_col);
        content.append(div_row);
    }
}
create_tables(lista_menu);