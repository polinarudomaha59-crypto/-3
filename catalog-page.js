const catalog = [
    { name: "Пластик", specs: "Пластиковые бутылки, канистры и упаковка.", desc: "Контейнер: жёлтый" },
    { name: "Бумага и картон", specs: "Газеты, журналы, коробки и чистый картон.", desc: "Контейнер: синий" },
    { name: "Стекло", specs: "Стеклянные бутылки и банки без остатков пищи.", desc: "Контейнер: зелёный" },
    { name: "Металл", specs: "Алюминиевые банки, металлические крышки и детали.", desc: "Контейнер: серый" },
    { name: "Батарейки", specs: "Использованные батарейки и небольшие аккумуляторы.", desc: "Специальный контейнер" }
];

const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");
const searchInput = document.querySelector("#search");

function renderCatalog(items) {
    catalogList.innerHTML = "";

    if (items.length === 0) {
        statusText.textContent = "Ничего не найдено";
        return;
    }

    statusText.textContent = "Найдено материалов: " + items.length;

    items.forEach(item => {
        const card = document.createElement("article");
        card.className = "card";
        card.innerHTML = `
            <h2>${item.name}</h2>
            <p>${item.specs}</p>
            <p><strong>${item.desc}</strong></p>
        `;
        catalogList.append(card);
    });
}

// Восстановление поиска
const savedQuery = localStorage.getItem("catalogSearchQuery");
if (savedQuery) {
    searchInput.value = savedQuery;
    renderCatalog(catalog.filter(i => i.name.toLowerCase().includes(savedQuery.toLowerCase())));
} else {
    renderCatalog(catalog);
}

// Обработка поиска
searchInput.addEventListener("input", function() {
    const query = searchInput.value.toLowerCase();
    localStorage.setItem("catalogSearchQuery", query);
    renderCatalog(catalog.filter(i => i.name.toLowerCase().includes(query)));
});