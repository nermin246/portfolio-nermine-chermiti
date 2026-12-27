


var bonnesReponses = [0, 1, 2, 1, 0, 2, 1, 0, 2, 0]; 
var bonnesCases = [0, 1, 2];                         

function corriger() {
    var note = 0;                  
    var correction = "";           
    var i, j;                      

    
    
    for (i = 0; i < bonnesReponses.length; i++) {
        var numero = i + 1;                                   
        var bonne = bonnesReponses[i];                        
        var choix = document.getElementsByName("q" + numero); 
        var reponseDonnee = -1;                               

        
        for (j = 0; j < choix.length; j++) {
            if (choix[j].checked === true) {
                reponseDonnee = j;
            }
        }

        
        var texteBonne = document.getElementById("q" + numero + "_" + bonne).nextElementSibling.innerHTML;

        
        if (reponseDonnee === bonne) {
            note = note + 1;                                  
            correction = correction + "<li class='bon'>Question " + numero + " : correct</li>";
        } else {
            correction = correction + "<li class='faux'>Question " + numero +
                         " : faux. Bonne réponse : " + texteBonne + "</li>";
        }
    }

    
    var cases = document.getElementsByName("q11");
    var toutBon = true;                                       
    for (j = 0; j < cases.length; j++) {
        var doitEtreCochee = (bonnesCases.indexOf(j) !== -1); 
        if (cases[j].checked !== doitEtreCochee) {
            toutBon = false;                                  
        }
    }
    if (toutBon === true) {
        note = note + 1;
        correction = correction + "<li class='bon'>Question 11 : correct</li>";
    } else {
        correction = correction + "<li class='faux'>Question 11 : faux. Bonne réponse : HTML, CSS et JavaScript</li>";
    }

    
    var total = bonnesReponses.length + 1;                    
    var zone = document.getElementById("resultat");           
    zone.innerHTML = "<h3>Ta note : " + note + " / " + total + "</h3>" +
                     "<p>Liste des réponses correctes :</p><ul>" + correction + "</ul>";
}



window.addEventListener("load", function () {
    var bouton = document.getElementById("btnValider");
    bouton.addEventListener("click", corriger);
});
