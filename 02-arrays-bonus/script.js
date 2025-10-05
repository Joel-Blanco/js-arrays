

const teachers = ["Nathan", "Ed", "Fabio", "Phil", "Carlo", "Lewis", "Luca"]; // NON MODIFICARE QUESTA VARIABILE

// 1. Inverti l'ordine degli insegnanti nell'array teachers
// e salva il risultato nella variabile reversedTeachers (provate a trovare i metodi e poi provate ad implementare la soluzione con il ciclo for)

///METHOD//
// const reversedTeachers = [...teachers].reverse();
// console.log(reversedTeachers);

///////////////////////////////////////

const reversedTeachers = [];
const lastIndex = teachers.length - 1;

for (let i = lastIndex; i >= 0; i--) {
  reversedTeachers.push(teachers[i]);
}
console.log(reversedTeachers);

// // 2. Crea un nuovo array chiamato 'longNames' che contenga solo gli insegnanti
// // con un nome di lunghezza maggiore o uguale a 5 caratteri
const longNames = [];

for (let i = 0; i < teachers.length; i++) {
  if (teachers[i].length >= 5) {
    longNames.push(teachers[i]);
  }
}
console.log(longNames);

// 3. Rimuovi 'Ed' dall'array teachers (fatelo con un metodo e poi provate a farlo anche con il ciclo for)

///METHOD///
// const edIndex = teachers.indexOf("Ed");
// console.log(edIndex);
// teachers.splice(edIndex, 1);
// console.log(teachers);

///////////////////////////////////////

for (let i = 0; i < teachers.length; i++) {
  if (teachers[i] === "Ed") {
    teachers.splice(i, 1);
    console.log(teachers);
  }
}

