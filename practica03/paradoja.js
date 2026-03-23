'use strict'

function add_date(dates_list){
    if(Array.isArray(dates_list) !== true){
        throw new TypeError('Error: date list must be an array');
    }
    if(arguments.length !== 1){
        throw new SyntaxError('Error: the function only accepts one argument');
    }
    let randn;
    randn = Math.trunc(364 * Math.random()); // Número entre 0 y 364 ambos inclusive
    dates_list.push(randn);
}

function check_dates(dates_list){
    let counter = 0;
    let counted_dates = [];
    let counted;
    let same_date = 1;
    if(Array.isArray(dates_list) !== true){
        throw new TypeError('Error: date list must be an array');
    }
    if(arguments.length !== 1){
        throw new SyntaxError('Error: the function only accepts one argument');
    }
    for(let i = 0; i < dates_list.length; ++i){
        counted = false;
        for(let k = 0; k < counted_dates.length; ++k){
            if(dates_list[i] === counted_dates[k]){
                counted = true;
            }
        }
        same_date = 1;
        if(counted === false){
            counted_dates.push(dates_list[i]);
            for(let j = 0; j < dates_list.length; ++j){
                if(j !== i && dates_list[i] === dates_list[j]){
                    same_date += 1;
                }
            }
        }
        if(same_date > 1){
            counter += same_date;
        }
    }
    return counter;
}

function generate_lists(){
    let x = [];
    while(check_dates(x) !== 2){
        add_date(x);
    }
    return x;
}

function convert_to_date(ndate){
    ndate = ndate * 24 * 60 * 60 * 10 ** 3; // Convertir el día a milisegundos
    let d = new Date(ndate);
    return d; 
}

try{
    let dates_list,date;
    dates_list = generate_lists();
    console.log(dates_list);
    console.log('Mes - Día')
    for(let i = 0; i < dates_list.length; ++i){
        date = convert_to_date(dates_list[i]);
        console.log(date.getMonth() + 1,'-',date.getDate());    // Sumar 1 a los meses ya que comprenden desde 0 a 11
    }
}catch(error){
    console.log(error.message);
}