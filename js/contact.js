
function verifierContact(evenement) {
    var nom = document.getElementById("nom").value;        
    var message = document.getElementById("message").value;
    var zone = document.getElementById("erreurContact");
    zone.innerHTML = "";                                    

    
    if (nom.length < 3) {
        zone.innerHTML = "Le nom doit contenir au moins 3 caractères.";
        evenement.preventDefault();                         
        return;
    }
    
    if (message.length < 10) {
        zone.innerHTML = "Le message doit contenir au moins 10 caractères.";
        evenement.preventDefault();
        return;
    }
    alert("Merci " + nom + " ! Ton message va être envoyé.");
}


window.addEventListener("load", function () {
    var formulaire = document.getElementById("formContact");
    formulaire.addEventListener("submit", verifierContact);
});
