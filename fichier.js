 function allerVersResultat(){
        let masse=document.getElementById("inputMasse").value;
        let taille=document.getElementById("inputTaille").value;
        if (masse<=0 ,taille <= 0){
            alert("veuiller entrer une masse et une taille valides.");
        return;
    }

window.location.href = "resultat.html?masse=" + masse + "&taille=" +taille;
}
    function afficherResultat(){
        let param = new URLSearchParams(window.location.search);
        let masse = parseFloat(param.get("masse"));
        let taille = parseFloat(param.get("taille"));
        let imc = Math.round(masse/(taille*taille));
        document.getElementById("resultats").innerHTML = "l'imc calculer est de  " +imc+ " kg/m<sup>2</sup>";
        let interpretation = document.getElementById("interpretation");
         if (imc >= 30){
            interpretation.innerHTML= "D'apres l'OMS l'individus souffre d'obesite.";
        }else if (imc >=25){
            interpretation.innerHTML="D'apres l'OMS l'individu souffre de surpoids";
        }else if (imc < 18.5){
            interpretation.innerHTML="D'apres l'OMS l'individu souffre de maigreur";
        }
         else {
            interpretation.innerHTML="D'apres l'OMS l'individu est en bonne sante ";
        }
    }
function NouvelleRecherche(){
    window.location.href = "index.html";
}
        