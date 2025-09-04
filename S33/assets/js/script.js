let mainTitle = document.getElementById("main-title");
console.log(mainTitle);


console.log(mainTitle.innerText);
mainTitle.innerText = "Titulo cambiado";
console.log(mainTitle.innerText);

console.log("------------------------------------")

console.log("SELECCIONAR POR CLASE")
let mainTexts = document.getElementsByClassName("main-title");
console.log(mainTitle)

console.log(mainTexts[0].innerText);
console.log(mainTexts[1].innerText);

mainTexts[1].innerText = "Texto otrooooooooo"

console.log("-------------------------------")
console.log("SELECCIONAR POR ETIQUETA");

let titles =  document.getElementsByTagName ("h2");

console.log(titles);
console.log(titles[2].innerText);

console.log("-------------------------------")
console.log("SELECCIONAR POR SINTAXIS CSS - QUERY SELECTOR");
let queryMainTitle = document.querySelector("#main-title");
console.log(queryMainTitle)

let queryMainTexts = document.querySelectorAll(".main-text");
console.log (queryMainTexts);

document.getElementById("clicker").addEventListener("click",function () {console.log("HAZ HECHO CLIC EN EL BOTON");
});