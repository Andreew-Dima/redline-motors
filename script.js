const carsData = {
    1: {
        name: "BMW X5 (E70)",
        year: "2011",
        price: "ВІД 12 550$",
        img: "img/car1.png",
        specs: `
            <p>Двигун: Дизель (3.0 л), 245 к.с.</p>
            <p>Пробіг: 185 000 км</p>
            <p>Коробка: Автомат (8-ст)</p>
            <p>Привід: Повний (xDrive)</p>
        `
    },
    2: {
        name: "Mercedes-Benz",
        year: "B-Class 2015 W242",
        price: "ВІД 12 800$",
        img: "img/car2.png",
        specs: `
            <p>Двигун: Бензин (1.6 л), 122 к.с.</p>
            <p>Пробіг: 120 000 км</p>
            <p>Коробка: Автомат (7-ст, 7G-DCT)</p>
            <p>Привід: Передній</p>
        `
    },
    3: {
        name: "Toyota Camry",
        year: "2020",
        price: "ВІД 27 800$",
        img: "img/car3.png",
        specs: `
            <p>Двигун: Бензин (2.5 л), 181 к.с.</p>
            <p>Пробіг: 75 000 км</p>
            <p>Коробка: Автомат (6-ст)</p>
            <p>Привід: Передній</p>
        `
    },
    4: {
        name: "Audi A4",
        year: "2022",
        price: "ВІД 36 000$",
        img: "img/car4.png",
        specs: `
            <p>Двигун: Бензин (2.0 л TFSI), 204 к.с.</p>
            <p>Пробіг: 45 000 км</p>
            <p>Коробка: Робот (7-ст, S tronic)</p>
            <p>Привід: Повний (quattro)</p>
        `
    },
    5: {
        name: "BMW X5",
        year: "2021",
        price: "ВІД 50 500$",
        img: "img/car5.png",
        specs: `
            <p>Двигун: Дизель (3.0 л), 265 к.с.</p>
            <p>Пробіг: 60 000 км</p>
            <p>Коробка: Автомат (8-ст)</p>
            <p>Привід: Повний (xDrive)</p>
        `
    }
};

const modal = document.getElementById("modal");

function openCarModal(id) {
    const car = carsData[id];
    if(car) {
        document.getElementById("m-img").src = car.img;
        document.getElementById("m-name").innerText = car.name;
        document.getElementById("m-year").innerText = car.year;
        document.getElementById("m-specs").innerHTML = car.specs;
        document.getElementById("m-price").innerText = "ЦІНА: " + car.price;
        
        modal.style.display = "flex";
    }
}

function closeModal() {
    modal.style.display = "none";
}

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

document.getElementById('consultationForm').addEventListener('submit', function(e) {
    e.preventDefault();
    alert("Заявку надіслано! Ми зателефонуємо вам.");
});

var map = L.map('map').setView([50.005, 36.25], 13);
L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
}).addTo(map);
L.marker([50.005, 36.25]).addTo(map).bindPopup('<b>RedLine Motors</b>').openPopup();