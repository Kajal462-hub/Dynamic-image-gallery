let stored = localStorage.getItem("cardsData");
let cardsArray;
if (stored === null) {
    cardsArray = []
}
else {
    cardsArray = JSON.parse(stored);
}

function getData() {
    let url = document.getElementById("image-url").value;
    let title = document.getElementById("image-title").value;
    if (url == "" || title == "") {
        return;
    }
    else {
        createCard(url, title)
        cardsArray.push({ url, title })
        localStorage.setItem("cardsData", JSON.stringify(cardsArray));
    }
}

function createCard(url, title) {
    let display = document.getElementById("card-container");
    let card = document.createElement("div");
    card.classList.add("card");
    let imageContainer = document.createElement("div");
    imageContainer.classList.add("image-container");
    let image = document.createElement("img");
    image.src = url;
    let imageDetail = document.createElement("div");
    imageDetail.classList.add("image-detail");
    let imageTitle = document.createElement("h2");
    imageTitle.textContent = title;

    imageContainer.appendChild(image);
    imageDetail.appendChild(imageTitle);
    card.appendChild(imageContainer);
    card.appendChild(imageDetail);
    display.appendChild(card);
}

function fetchData() {
    cardsArray.forEach((val) => {
        createCard(val.url, val.title)
    })
}

function removeCard() {
    let display = document.getElementById("card-container");
    let card = document.getElementsByClassName("card")
    display.removeChild(card[card.length-1]);
}

function clearData() {
    localStorage.clear();
}