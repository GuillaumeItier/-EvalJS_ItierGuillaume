//Le fichier JS pour la partie Météo

//Création de la div 
const info = document.createElement("div");

//application du style CSS sur la div "info"
info.style.height="300px";
info.style.width="200px";
info.style.marginTop="16px";
info.style.marginBottom="16px";
info.style.border="3px ,solid, grey";
info.style.padding="16px 12px 24px 12px"


//insertion de la div "info" dans la div "cardMeteo", avant le bouton "chargerButton"
const cardMeteo = document.querySelector(".cardMeteo");
const chargerButton = document.querySelector("#chargerButton");
cardMeteo.insertBefore(info,chargerButton);


//Création de la fonction addInfo() ,pour ajouter du text dans la div "info"
function addInfo (txt) {
    info.textContent = txt;
};

//Création de la fonction button(), pour ajouter une classe au bouton
function button() {
    chargerButton.classList.add("button__cardMeteo");
}

//Création des events pour le changement de couleur du bouton "chargerButton"
chargerButton.addEventListener("mousedown", function(){
    chargerButton.classList.add("button_orange");
});

document.addEventListener("mouseup", function(){
    chargerButton.classList.remove("button_orange");
});

//Création de l'event qui ajoute les info méteo dans la div "info"
let infos;
chargerButton.addEventListener("click", function(){
    fetch("https://prevision-meteo.ch/services/json/toulouse")
    .then(response => {
        return response.json();
    })
    .then(data => {
        console.log(data);
        // Exemple : afficher la température actuelle
        console.log(data.current_condition.tmp);
        info.innerText= `condition actuelle : 
                         ${data.current_condition.condition}

                         température actuelle :
                         ${data.current_condition.tmp}

                         température maximum du jour:
                         ${data.fcst_day_0.tmax}

                         température minimum du jour:
                         ${data.fcst_day_0.tmin}
                         `;
        button();
    })
    .catch(error => {
        console.error("Erreur:", error);
    });
});

