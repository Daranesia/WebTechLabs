// js/script.js - oefening 2: waarden en rekenen
// Schrijf onder elke opdracht je code. Alles verschijnt in de console.
// Regels: const tenzij je een reden hebt voor let, template literals, puntkomma's.

// 2.1 Maak variabelen voor je voornaam, je naam en je woonplaats.
//     Toon: Hallo, ik ben Bert Sterkx en ik woon in Antwerpen.
//     (met je eigen gegevens, in één template literal)
const naam = "Daranesia";
const an = "Conf";
const wp = "Ant";
console.log(`Hallo, ik ben ${naam} ${an} en ik woon in ${wp}.`);

// 2.2 Maak urenInEenDag, dagenInEenJaar en urenInEenJaar (die laatste bereken je).
//     Toon: In een jaar zijn er 8760 uren.
const urenInEenDag = 24;
let dagenInEenJaar = 365.2425;
const urenInEenJaar = urenInEenDag * dagenInEenJaar;
console.log(`In een jaar zijn er ${urenInEenJaar} uren.`);


// 2.3 Bereken op dezelfde manier het aantal minuten in een decennium (reken met 365 dagen).
//     Kies zelf goede namen. Toon: In een decennium zijn er ... minuten.
dagenInEenJaar = 365;
const minutenInEenDecennium = urenInEenDag*60*dagenInEenJaar*10;
console.log(`In een decennium zijn er ${minutenInEenDecennium} minuten.`);

// 2.4 Hoeveel seconden ben jij oud? Vertrek van je leeftijd in jaren.
//     Toon: Ik ben ongeveer ... seconden oud.
const leeftijd = 19;
console.log(`In een decennium zijn er ${leeftijd*86400*365.2425} minuten.`);


// 2.5 Iemand is 912000000 seconden oud. Hoeveel volledige jaren is dat?
//     Toon: Wie 912000000 seconden oud is, is ... jaar.


// 2.6 Een rechthoek: basisInCm is 2, hoogteInCm is 3.
//     Toon: De oppervlakte is 6 cm².
//     Toon: De omtrek is 10 cm.


// 2.7 Een koffie kost 3.2 euro. Je bestelt er 3.
//     Toon eerst het totaal zoals JavaScript het berekent.
//     Toon dan: Totaal: 9.60 euro


// 2.8 Een string heeft eigenschappen en methods.
const zin = "Edgar Degas was a French artist famous for his paintings, sculptures, prints, and drawings.";
//     Toon het aantal tekens van zin.
//     Toon alleen het stuk "French artist" (slice).
//     Toon de zin met "famous" vervangen door "known".
//     Toon de zin in hoofdletters.
//     Toon of het woord "dance" in de zin staat.
console.log(zin.length);
console.log(zin.slice(22, 35));
console.log(zin.replace("famous", "known"));
console.log(zin.toUpperCase());
console.log(zin.includes("dance"));

