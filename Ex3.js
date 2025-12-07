let genre = prompt("Entrez votre genre (M pour masculin, F pour féminin) :");
genre = genre.toUpperCase();
if (genre === "M") {
    alert("Bonjour Monsieur !");
} else if (genre === "F") {
    alert("Bonjour Madame !");
} else {
    alert("Genre invalide ! Veuillez entrer M ou F.");
}
