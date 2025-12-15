/*
Crea 10 oggetti che rappresentano una zucchina.
Dividi in due array separati le zucchine che misurano meno o più di 15cm.
Infine stampa separatamente quanto pesano i due gruppi di zucchine.
 */


//Creo 10 oggetti che rappresentano una zucchina.
const zucchine = [
  { "varieta": "Nera", peso: 200, lunghezza: 15 },
  { "varieta": "Chiara", peso: 180, lunghezza: 14 },
  { "varieta": "Romanesca", peso: 220, lunghezza: 16 },
  { "varieta": "Tonda", peso: 250, lunghezza: 12 },
  { "varieta": "Gialla", peso: 190, lunghezza: 15 },
  { "varieta": "Lunga", peso: 300, lunghezza: 20 },
  { "varieta": "Striata", peso: 210, lunghezza: 17 },
  { "varieta": "Fiorentina", peso: 230, lunghezza: 18 },
  { "varieta": "Barese", peso: 260, lunghezza: 19 },
  { "varieta": "Genovese", peso: 240, lunghezza: 16 }
];

console.log(zucchine); 

// Dividi in due array separati le zucchine che misurano meno o più di 15cm.
//creo due array vuoti 
let zucchineLunghezzaMinore = []; 
let zucchineLunghezzaMaggiore = []; 

//ciclo sugli oggetti e pusho il risultato in uno dei due array in base alla lunghezza 
for(let i = 0; i <zucchine.length; ++i ) {

    if(zucchine[i].lunghezza < 15) {
        zucchineLunghezzaMinore.push(zucchine[i]);
    }
    else {
        zucchineLunghezzaMaggiore.push(zucchine[i]); 
    }
}

console.log("Array con lunghezza < di 15:", zucchineLunghezzaMinore); 
console.log("Array con lunghezza >= di 15: ",zucchineLunghezzaMaggiore);

//Infine stampa separatamente quanto pesano i due gruppi di zucchine.
//creo due varibili risultato per i due gruppi 
let risultatoPesoMinore = 0;
let risultatoPesoMaggiore = 0; 

//ciclo sull'array lunghezza minore 
for(let i =0; i < zucchineLunghezzaMinore.length; ++i ) {
    risultatoPesoMinore += zucchineLunghezzaMinore[i].peso; 
}

//ciclo sull'array lunghezza maggiore 
for(let i = 0; i < zucchineLunghezzaMaggiore.length; ++i) {
    risultatoPesoMaggiore += zucchineLunghezzaMaggiore[i].peso;
}


console.log("Totale peso lunghezza minore di 15 :" ,risultatoPesoMinore);
console.log("Totale peso lunghezza maggiore di 15 :",risultatoPesoMaggiore); 

