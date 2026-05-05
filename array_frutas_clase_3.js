/* CLASE 3 */
/* Arrays y loops */


// 1. Array de frutas 
let listadefrutas = ["Limón", "Piña", "Naranja", "Uva", "Piña", "Naranja", "Piña", "Melón", "Naranja", "Sandía", "Piña", "Melón"];

console.log(listadefrutas[2]); // Imprime "Naranja"
console.log(listadefrutas[12]); // No está el valor --> Undefined 
/* NOTA/RECORDATORIO: Diferencia entre "let" y "const"; en el 1ero se permite reasignar, en el 2do ya no se puede */


/* Funciones con el array (EXTRA) */
console.log ("Lista de frutas");
console.log (listadefrutas);

listadefrutas.push("Fresa");  // Agrega + "Fresa" al final del arreglo
console.log("Se agregó otra Fresa a la lista"); 
console.log(listadefrutas);

listadefrutas.splice(1, 1);  // Elimina - "Piña"   --> Elimina 1 elemento en el índice 1 (splice: elimina un valor específico del índice)*
console.log("Se quitó Piña de la lista"); 
console.log(listadefrutas);



// 2. Objeto para almacenar la cantidad de cada tipo de fruta (recorre el arreglo y cuenta las frutas: for/while)

let inventarioFrutas = {};
 

/* For */
for (let i = 0; i < listadefrutas.length; i++) {

    let fruta = listadefrutas[i];

    if (inventarioFrutas[fruta]) {
        inventarioFrutas[fruta]++;
    } else {
        inventarioFrutas[fruta] = 1;
    }
};

for (let fruta in inventarioFrutas) {
    console.log(fruta + ": " + inventarioFrutas[fruta]);
}


/* While */
inventarioFrutas = {};     /* ---> Se vuelven a colocar ambos porque debe REINICIARSE, ya que sino, se contará doble al final debido al for */
let i = 0;                

while (i < listadefrutas.length) {

    let fruta = listadefrutas[i];

    if (inventarioFrutas[fruta]) {
        inventarioFrutas[fruta]++;
    } else {
        inventarioFrutas[fruta] = 1;
    }

    i++;
}

for (let fruta in inventarioFrutas) {
    console.log(fruta + ": " + inventarioFrutas[fruta]);
}

