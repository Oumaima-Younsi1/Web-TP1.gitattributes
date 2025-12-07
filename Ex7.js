alert=("Bienvenue sur ma page !");
let nom =prompt("saisir le nom");
let rep=confirm("Voulez-vous afficher votre nom sur la page ?");
if(rep===false)
    {
   document.write("Vous avez choisi de ne pas afficher votre nom.");
    }
else
{
   document.write("bonjour ton nom  est :"+nom);
}