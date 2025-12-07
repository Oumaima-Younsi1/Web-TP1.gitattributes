let a=prompt("entrer le premiér nombre");
let b=prompt("entrer le deuxiéme nombre");
let op=prompt("choisir entre + - * et /");
let r=0;
if(op==="+"){
     r=parseInt(a)+parseInt(b);
    alert("resultat = "+r);
}
if(op==="-"){
    r=parseInt(a)-parseInt(b);
    alert("resultat = "+r);
}
if(op==="*"){
  r=parseInt(a)*parseInt(b);
   alert("resultat = "+r);
}
if(op==="/" && b!==0){
   r=parseInt(a)/parseInt(b);
    alert("resultat = "+r);
}
