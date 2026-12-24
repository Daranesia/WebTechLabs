// js/script.js - oefening 5: arrays

// 5.1 Maak een array deStijl met "Theo van Doesburg", "Piet Mondriaan",
//     "Bart van der Leck", "Gerrit Rietveld" en "Georges Vantongerloo".
//     Toon elk element met for...of.
const arr = ["Theo van Doesburg", "Piet Mondriaan", "Bart van der Leck", "Gerrit Rietveld", "Georges Vantongerloo"];
for (el of arr) {
    console.log(el);
}

// 5.2 Maak een array kunstenaars met "Pablo Picasso", "Amedeo Modigliani" en
//     "Edouard Manet". Doe daarna, elk in een eigen statement:
//     - voeg vooraan "Claude Monet" toe
//     - haal "Pablo Picasso" weg
//     - haal "Amedeo Modigliani" weg
//     - voeg achteraan "Edgar Degas" toe
//     Toon het resultaat als één string, met een komma en een spatie tussen de namen.
let kunst = ["Pablo Picasso", "Amedeo Modigliani", "Edouard Manet"];
kunst.unshift("Claude Monet");
kunst.splice(kunst.indexOf("Pablo Picasso"), 1);
kunst.splice(kunst.indexOf("Amedeo Modigliani"), 1);
kunst.push("Edgar Degas");
console.log(kunst.join(", "))

// 5.3 Maak een lege array kwadraten. Voeg met een lus de kwadraten van 1 tot en
//     met 20 toe (1, 4, 9, ...). Bereken daarna met een tweede lus de som.
//     Toon: 20 kwadraten, samen ...
let kwad = [];
for (i=0;i<=20;i++) {
    kwad.push(i*i);
}
let sum = 0;
for (i=0;i<kwad.length;i++) {
    sum += kwad[i];
}
console.log(sum);

// 5.4 Een array kan arrays bevatten.
const juichen = [[3, "hoera"], [2, "joehoe"], [4, "hehe"]];
//     Toon elk woord zo vaak als het getal ervoor zegt: 3 keer hoera, 2 keer joehoe,
//     4 keer hehe. Je hebt een lus in een lus nodig. Tip: juichen[1][1] is "joehoe".

for (i=0;i<juichen.length;i++) {
    for (w=0;w<juichen[i][0];w++) {
        console.log(juichen[i][1]);
    }
}


// 5.5 Tel en reken over een hele rij.
const scores = [14, 8, 17, 9, 12, 10];
//     Tel hoeveel scores 10 of meer zijn, en bereken het gemiddelde.
//     Toon: 4 van de 6 geslaagd, gemiddelde 11.7
let gesl = 0;
let avg = 0;
for (i=0;i<scores.length;i++) {
    if (scores[i] >= 10) {
        gesl++;
    }
    avg += scores[i];
}
avg = avg/scores.length;

console.log(`${gesl} van de ${scores.length} geslaagd, gemiddelde ${avg}`);