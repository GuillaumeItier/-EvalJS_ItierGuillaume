const usersHuman = [{
        type: "humain",
        name: "John Doe",
        email: "j.smith@gmail.com",
        age: 25,
        avatar : './img/john.png',
        icon : './img/john_icon.png',
        latitude : 43.604429,
        longitude : 1.443812
    },
    {
        type: "humain",
        name: "Jane Smith",
        email: "ja.doe@sfr.fr",
        age: 5,
        avatar : './img/jane.png',
        icon : './img/jane_icon.png',
        latitude : 43.60792, 
        longitude : 1.44133
    },
    {
        type: "humain",
        name: "Le Vénérable",
        email: "levy@gmail.com",
        age: 500,
        avatar : './img/venerable.png',
        icon : './img/venerable_icon.png',
        latitude : 43.60053,
        longitude : 1.44590
    }
];

const usersPet = [{
        type: "animal de compagnie",
        espece: "chien",
        name: "Rox",
        age: 7,
        propriétaire: "John Doe",
        avatar : './img/chien.png',
        icon : './img/chien_icon.png',
        latitude : 43.60377,
        longitude : 1.43583
    },
    {
        type: "animal de compagnie",
        espece: "renard",
        name: "Roukie",
        age: 300,
        propriétaire: "Le Vénérable",
        avatar : './img/renard.jpg',
        icon : './img/renard_icon.png',
        latitude : 43.59602,
        longitude : 1.43692
    }
];

const usersXeno = [{
        type: "Xeno",
        espece: "Krogan",
        name: "Wrex",
        menace: "Rouge",
        age: 45,
        avatar : './img/wrex.png',
        icon : './img/wrex_icon.png',
        latitude : 43.59555,
        longitude : 1.45257
    },
    {
        type: "Xeno",
        espece: "Turien",
        name: "Garrus",
        menace: "Vert",
        age: 35,
        avatar : './img/garrus.png',
        icon : './img/garrus_icon.png',
        latitude : 43.61108,
        longitude : 1.45539
    },
    {
        type: "Xeno",
        espece: "Asari",
        name: "Liara",
        menace: "ULTRA Rouge",
        age: 25,
        avatar : './img/liara.png',
        icon : './img/liara_icon.png',
        latitude : 43.61183,
        longitude :  1.43222
    }
];

//Création de la const tableData
const tabData = [];

//Ajout des const usersHuman, usersPet, usersXeno dans le tableau tabData
tabData.push(usersHuman,usersPet,usersXeno);


console.log(tabData);


//Creation de la fonction cardHuman

function cardHuman (objet){
    const article = document.createElement("article");
    const title = document.createElement("h2");
    title.textContent = objet.name;
    const image = document.createElement("img");
    image.setAttribute("src" , objet.avatar);
    image.setAttribute("alt" , `Portrait de : ${objet.name}`);
    const paragraph = document.createElement("p");
    paragraph.textContent = `age : ${objet.age} -
                             email : ${objet.email}`;
    article.innerHTML = title.outerHTML + image.outerHTML + paragraph.outerHTML;
    article.classList.add("card");
    return article ; 
}

//Création de la fonction cardPed

function cardPet (objet){
    const article = document.createElement("article");
    const title = document.createElement("h2");
    title.textContent = objet.name;
    const image = document.createElement("img");
    image.setAttribute("src" , objet.avatar);
    image.setAttribute("alt" , `Portrait de : ${objet.name}`);
    const paragraph = document.createElement("p");
    paragraph.textContent = `age : ${objet.age} - 
                             espece : ${objet.espece} - 
                             propriétaire : ${objet.propriétaire}`;
    article.innerHTML = title.outerHTML + image.outerHTML + paragraph.outerHTML;
    article.classList.add("card");
    return article ; 
}

//Création de la fonction cardXeno
function cardXeno (objet){
    const article = document.createElement("article");
    const title = document.createElement("h2");
    title.textContent = objet.name;
    const image = document.createElement("img");
    image.setAttribute("src" , objet.avatar);
    image.setAttribute("alt" , `Portrait de : ${objet.name}`);
    const paragraph = document.createElement("p");
    paragraph.textContent = `age : ${objet.age} - 
                           espece : ${objet.espece} - 
                           niveau de menace : ${objet.menace}`;
    article.innerHTML = title.outerHTML + image.outerHTML + paragraph.outerHTML;
    article.classList.add("card");
    return article ; 
}

//Création de la fonction profil
function profil(tab){
    let cardList = [];
    for (let i = 0 ; i < tab.length ; i++){
        if( tab[i].type == "humain" ){
            cardList.push(cardHuman(tab[i]));
        }else if( tab[i].type == "animal de compagnie"){
            cardList.push(cardPet(tab[i]));
        }else if( tab[i].type == "Xeno"){
            cardList.push(cardXeno(tab[i]));
        }else{
            console.log("Type de Profil non Existant")
        }
    }
    return cardList ;
}

console.log(profil(usersXeno));

//Création de la fonction profilAll()
function profilAll(tabX) {
    const profils = document.querySelector(".profils");
    for (let i = 0 ; i < tabX.length ; ++i){
        const cardTab = profil(tabX[i]);
        for (let j = 0 ; j < cardTab.length ; j++){
            profils.appendChild(cardTab[j]);
        }
    }
}

profilAll(tabData);


//CARTE INTERACTIVE
//Installation de la carte intéractive
let map = L.map('map').setView([43.604429,  1.443812], 14);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

//Création de la fonction markerProfil
function markerProfil(objet) {
    const ICON = L.icon({
        iconUrl: objet.icon ,
        iconSize: [50, 83],
        iconAnchor: [25, 83],
    });
    let marker = L.marker([objet.latitude, objet.longitude], {icon: ICON}).addTo(map);
    return marker ;
};

console.log(tabData);

//Création de la fonction callMarkerProfil ,qui ser à placer le marqueur de chaque profil
function callMarkerProfil (array){
    return array.map( (tab) => tab.map( (objet) => markerProfil(objet) ) );
};

//Placement des marqueurs
callMarkerProfil(tabData);




