// Il tuo compito è creare un sito e-commerce per Smartphones.
// L'homepage che stai per creare sarà la vetrina dei prodotti disponibili, con qualche informazione per ciascun prodotto.
// Non sono richieste funzionalità di carrello/cassa.
// - Completa gli esercizi dall'1 al 6 SOLAMENTE con HTML
// - Completa gli altri esercizi con JS

//ESERCIZI IN HTML

// ESERCIZIO 1: Inserisci un tag h1 con il nome del tuo negozio
// ESERCIZIO 2: Aggiungi una tabella con i 5 prodotti più in vista del tuo negozio
// ESERCIZIO 3: Aggiungi per ogni prodotto un'immagine, un titolo, una descrizione e un prezzo
// ESERCIZIO 4: Per ogni elemento della tabella aggiungi un link di Amazon al prodotto esistente
// ESERCIZIO 5: Aggiungi un footer con il nome e l'indirizzo del tuo negozio
// ESERCIZIO 6: Aggiungi un campo testuale in cui l'utente può lasciare un commento su un prodotto (al momento non serve inserire nessuna "vera" funzionalità di POST/salvataggio!)

//ESERCIZI IN JS
// ESERCIZIO 7: Scrivi una funzione per cambiare il contenuto del tag h1 in qualcos'altro
// ESERCIZIO 8: Scrivi una funzione per cambiare il colore di background della pagina
// ESERCIZIO 9: Scrivi una funzione per cambiare l'indirizzo presente nel footer in un altro, fittizio
// ESERCIZIO 10: Scrivi una funzione per aggiungere una classe CSS ad ogni link Amazon della tabella
// ESERCIZIO 11: Scrivi una funzione per aggiungere/togliere una classe CSS a tutte le immagini della tabella; questa classe deve modificare la visibilità/invisibilità dell'immagine
// ESERCIZIO 12: Scrivi una funzione per cambiare il colore del prezzo di ogni prodotto in uno differente, ogni volta che viene invocata

function modificaH1() {
  document.getElementsByTagName("h1")[0].innerHTML = prompt("Nuovo titolo")
}

function cambiaBackground() {
  document.body.style.background = "#f8e6b4"
}

function cambiaIndirizzo() {
  document.getElementsByTagName("address")[0].innerHTML =
    prompt("Nuovo indirizzo")
}

function aggiungiClasseLink() {
  const links = document.querySelectorAll("td > a")
  for (let link of links) {
    link.classList.add("amazon")
  }
}

function mostraNascondiImmagini() {
  const images = document.querySelectorAll("td > img")
  for (let image of images) {
    image.classList.toggle("hide")
  }
}

function coloraPrezzi() {
  //   let colors = ["#e92828", "#fac42f", "#5ab835", "#2040f5", "#c526ca"]

  const prezzi = document.querySelectorAll("tr > td:nth-child(4)")
  for (let prezzo of prezzi) {
    let random = Math.floor(Math.random() * colors.length)
    // prezzo.style.color = colors[random]
    prezzo.style.color = "#" + Math.floor(Math.random() * 16777215).toString(16)
  }
}
