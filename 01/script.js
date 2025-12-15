/*Creare un array di oggetti:
Ogni oggetto descriverà una bici da corsa con le seguenti proprietà: nome e peso.
Stampare a schermo la bici con peso minore.
 */

const output = document.getElementById("output"); 
//creo un array di oggetti biciclette 
const biciclette = [

    { "nome": "Bici da corsa", "peso": 20 },

    { "nome": "Mountain bike", "peso": 18 },

    { "nome": "Bici da trekking", "peso": 19 },

    { "nome": "Bici elettrica", "peso": 21.5 },

    { "nome": "Bici BMX", "peso": 22 },

    { "nome": "Bici da cross", "peso": 20 }
];


//considero inizialmente la prima bici come la più leggera 
let biciPesoMinore = biciclette[0];


// ciclo for per confrontare il peso delle bici e stabilire quale è quella con peso minore 

for (let x = 0; x < biciclette.length; x++) {

    //se il peso della bici corrente è minore di quello della bici più leggere trovata fin ora , aggiorno la variabile
    if (biciclette[x].peso < biciPesoMinore.peso) {
        biciPesoMinore = biciclette[x];

    }

}

console.log("La bici più leggera è ", biciPesoMinore.nome, "e pesa :", biciPesoMinore.peso, "Kg");
//output.innerHTML = `La bici più leggera è  ${biciPesoMinore.nome} e pesa : ${biciPesoMinore.peso} Kg`; 
