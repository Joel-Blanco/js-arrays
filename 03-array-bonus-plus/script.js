

// Crea un array vuoto. Genera 6 numeri casuali compresi tra 1 e 100, inserisci nel array solo i numeri dispari.
const randomNumber_6 = [];

while (randomNumber_6.length < 6) {
  const number = Math.floor(Math.random() * 100) + 1;
  if (number % 2 !== 0) {
    randomNumber_6.push(number);
  }
}
console.log(randomNumber_6);

// Crea un array di numeri interi e fai la somma di tutti gli elementi che sono in posizione dispari.
const numbers = [3, 12, 25, 54, 67, 91];
let total = 0;

for (let i = 0; i < numbers.length; i++) {
  if (i % 2 !== 0) {
    total += numbers[i];
  }
}

console.log(total);

// Chiedi un numero di 4 cifre all’utente e calcola la somma di tutte le cifre che compongono il numero.


const userNumber = (prompt("Digita un numero di 4 cifre per sommarle tra di loro"));
let userNumberTotal = 0;

if (userNumber.length === 4) {
    for (let i = 0; i < userNumber.length; i++) {
    userNumberTotal += parseInt(userNumber[i]);
    }
    console.log(`la somma delle cifre inserite è ${userNumberTotal}`);

} else {
    console.log("per favore inserisci un numero di 4 cifre");
}

// Calcola la somma e la media dei primi 10 numeri.
const first6 = randomNumber_6;
const last4 = userNumber.split('').map(Number);
const digits_10 = [...first6, ...last4];

let sum_10 = 0;

for (let i = 0; i < digits_10.length; i++) {
  sum_10 += digits_10[i];
}
const media_10 = sum_10 / digits_10.length;

console.log(`La somma dei 10 numeri è ${sum_10}`);
console.log(`La media dei 10 numeri è ${media_10}`);

// Generatore di nomi e cognomi casuali: il Grande Gatsby ha una lista di nomi e una lista di cognomi, e da queste vuole generare una falsa lista di invitati con nome e cognome
const names = ["Daniela", "Joel", "Francesco", "Giuseppe", "Edoardo", "Filippo"];
const lastNames = ["Rossi", "Russo", "Ambrosini", "Blanco", "Nakada", "Robles"];
const guests = []
const guestNumber = 15;

while (guests.length < guestNumber) {
  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomLastname = lastNames[Math.floor(Math.random() * lastNames.length)];
  
    const fullName = `${randomName} ${randomLastname}`;
    if (!guests.includes(fullName)) {
    guests.push(fullName);
    }

    if (guests.length === names.length * lastNames.length) {
    break;
    }
}
console.log(guests);
console.log(`Nomi completi unici generati: ${guests.length}`);