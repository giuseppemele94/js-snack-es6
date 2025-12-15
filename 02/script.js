/*
 Creare un array di oggetti di squadre di calcio.
Ogni squadra avrà diverse proprietà: nome, punti fatti, falli subiti.
Nome sarà l’unica proprietà da compilare, le altre saranno tutte settate a 0.
Generare numeri random al posto degli 0 nelle proprietà “punti” fatti e “falli subiti”.
Infine, creiamo un nuovo array i cui elementi contengono solo nomi e falli subiti e stampiamo tutto in console.

 */

//array di oggetti 
const squadre = [

    {
        "nome": "Inter",
        "puntiFatti": 0,
        "falliSubiti": 0
    },
    {
        "nome": "Milan",
        "puntiFatti": 0,
        "falliSubiti": 0
    },
    {
        "nome": "Juventus",
        "puntiFatti": 0,
        "falliSubiti": 0
    },
    {
        "nome": "Napoli",
        "puntiFatti": 0,
        "falliSubiti": 0
    },
    {
        "nome": "Roma",
        "puntiFatti": 0,
        "falliSubiti": 0
    },
    {
        "nome": "Lazio",
        "puntiFatti": 0,
        "falliSubiti": 0
    }
];

//console.log(squadre);


// Ciclo sull’array delle squadre
// Ad ogni iterazione assegno valori casuali
// alle proprietà puntiFatti e falliSubiti

for (let i = 0; i < squadre.length; ++i) {
    squadre[i].puntiFatti = randomNumber(1, 100);
    squadre[i].falliSubiti = randomNumber(1, 100);
}
console.log(squadre);

//Creo un nuovo array 
// che conterrà solo nome e falliSubiti di ogni squadra 
//creo un array inizizalmente vuoto
let falliPerSquadra = [];

//ciclo nell'array delle squadre 
for (let i = 0; i < squadre.length; ++i) {

    //ad ogni iterazione creo un oggetto che conterrà nome e falli subiti 
    const squadraRidotta = {
        "nome": squadre[i].nome,
        "falliSubiti": squadre[i].falliSubiti
    }

    //inserisco l'oggetto nell'array finale
    falliPerSquadra.push(squadraRidotta);
}

//stampo 
console.log(falliPerSquadra); 

//funzione per generare dei numeri random compresi tra min e max 
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}



