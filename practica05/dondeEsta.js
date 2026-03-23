'use strict'

let marcador_coche;

let mapa = L.map('id_mapa').setView([0, 0], 16);
L.tileLayer('http://{s}.tile.osm.org/{z}/{x}/{y}.png', {
attribution: '&copy; <a href="http://osm.org/copyright">OpenStreetMap</a>'
}).addTo(mapa);

function success(pos){
    let x = pos.coords;
    mapa = mapa.setView([x.latitude, x.longitude], 16);
    console.log("latitud", x.latitude);
    let marcador = L.marker([x.latitude,x.longitude]).addTo(mapa);
    marcador.bindPopup("Yo").openPopup();
}

function success_2(pos){
    console.log("Success2");
    let x = pos.coords;
    localStorage.setItem("pos_coche", JSON.stringify([x.latitude, x.longitude]));
    if(marcador_coche){
        marcador_coche.remove();
    }
    marcador_coche = L.marker([x.latitude,x.longitude]).addTo(mapa);
    marcador_coche.bindPopup("Coche").openPopup();
}

function error(err){
    console.warn(`ERROR(${err.code}): ${err.message}`);
}

function saveposittion(){
    console.log("Guardando");
    navigator.geolocation.getCurrentPosition(success_2, error, {enableHighAccuracy: true,timeout: 5000,maximumAge: 0});
    let pos = localStorage.getItem("pos_coche");
    if (!pos){
        b.classList.toggle("hidden");
    }
}

function deleteposittion(){
    console.log("Borrando");
    localStorage.removeItem("pos_coche");
    let pos = localStorage.getItem("pos_coche");
    marcador_coche.remove();
    if (!pos){
        b.classList.toggle("hidden");
    }
}

navigator.geolocation.getCurrentPosition(success, error, {enableHighAccuracy: true,timeout: 5000,maximumAge: 0});
let r = document.querySelector("#recordar");
let b = document.querySelector("#borrar");
r.addEventListener("click",saveposittion);
b.addEventListener("click", deleteposittion);
let pos_guardada = localStorage.getItem("pos_coche");
if (pos_guardada){
    console.log("Hay guardada");
    let [lat, lon] = JSON.parse(pos_guardada);
    marcador_coche = L.marker([lat,lon]).addTo(mapa);
    marcador_coche.bindPopup("Coche").openPopup();
}else{
    console.log("No hay guardada");
    b.classList.toggle("hidden");
}