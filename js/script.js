(function () {
    "use strict";

    var CATALOG = [
        { id: 1, title: "Хлеб ржаной на закваске", desc: "Кисловатый мякиш, плотная корочка. 100% ржаная мука, 36 часов брожения.", price: "95 ₽", img: "images/bread-rye.jpg" },
        { id: 2, title: "Круассан с маслом", desc: "Слоёный, хрустящий снаружи, мягкий внутри. Сливочное масло 82,5%.", price: "78 ₽", img: "images/croissant.jpg" },
        { id: 3, title: "Булочка с корицей", desc: "Сдобное тесто, корица, тростниковый сахар. Глазурь из сливочного сыра.", price: "65 ₽", img: "images/cinnamon-roll.jpg" },
        { id: 4, title: "Бородинский", desc: "Классический заварной хлеб с кориандром и тмином.", price: "89 ₽", img: "images/borodinsky.jpg" },
        { id: 5, title: "Багет пшеничный", desc: "Хрустящая корочка, мягкий пористый мякиш. Идеален к завтраку.", price: "72 ₽", img: "images/baguette.jpg" },
        { id: 6, title: "Слойка с вишней", desc: "Дрожжевая слойка, начинка из цельной вишни без красителей.", price: "84 ₽", img: "images/cherry-puff.jpg" }
    ];

    function buildCard(item) {
        var card = document.createElement("article");
        card.className = "card";
        card.innerHTML =
            '<img class="card__img" src="' + item.img + '" alt="' + item.title + '" loading="lazy">' +
            '<div class="card__body">' +
            '<h3 class="card__title">' + item.title + "</h3>" +
            '<p class="card__desc">' + item.desc + "</p>" +
            '<span class="card__price">' + item.price + "</span>" +
            '<button class="btn card__buy" data-id="' + item.id + '">В корзину</button>' +
            "</div>";
        return card;
    }

    var grid = document.getElementById("catalogGrid");
    if (grid) {
        CATALOG.forEach(function (item) {
            grid.appendChild(buildCard(item));
        });
    }

    document.addEventListener("click", function (e) {
        if (e.target.classList.contains("card__buy")) {
            var id = Number(e.target.getAttribute("data-id"));
            var product = CATALOG.find(function (p) { return p.id === id; });
            if (product) {
                alert("Добавлено в корзину: " + product.title);
            }
        }
    });

    var orderBtn = document.getElementById("orderBtn");
    if (orderBtn) {
        orderBtn.addEventListener("click", function () {
            var gridEl = document.getElementById("catalog");
            if (gridEl) {
                gridEl.scrollIntoView({ behavior: "smooth" });
            }
        });
    }
})();
