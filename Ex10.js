let n=Number(prompt("entrer le numéro de mois"));
if(n<1 || n>12)
    {
        alert("entrer un numéro valide");
    }
else {
    switch(n)
    {
        case 1: alert("Janvier") 
        break;
        case 2: alert("Février");
        break;
        case 3: alert("Mars");
        break;
        case 4: alert("Avril");
        break;
        case 5: alert("Mai");
        break;
        case 6: alert("Juin");
        break;
        case 7: alert("Juillet");
        break;
        case 8: alert("Aout");
        break;
        case 9: alert("Septembre");
        break;
        case 10: alert("Octobre");
        break;
        case 11: alert("Novembre");
        break;
        case 12: alert("Décembre");
        break;
    }
}