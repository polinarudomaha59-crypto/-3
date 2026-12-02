// ==========================================
// 1. ДАННЫЕ (Настольные игры)
// ==========================================
const catalog = [{
        position: 1,
        name: "Настольная игра 'Каркассон'",
        specs: "Стратегия · 2-5 игроков",
        description: "Классическая игра о построении средневековых городов"
    },
    {
        position: 2,
        name: "Настольная игра 'Колонизаторы'",
        specs: "Стратегия · 3-4 игрока",
        description: "Торгуйте и стройте поселения на необитаемом острове"
    },
    {
        position: 3,
        name: "Настольная игра 'Диксит'",
        specs: "Ассоциации · 3-6 игроков",
        description: "Игра на воображение и ассоциативное мышление"
    }
];

// ==========================================
// 2. ФУНКЦИЯ ПОИСКА
// ==========================================
function filterByText(items, query) {
    const normalized = query.trim().toLowerCase();
    if (normalized === "") {
        return items;
    }
    return items.filter(item => item.name.toLowerCase().includes(normalized));
}

// ==========================================
// 3. ЛОГИКА ВЫВОДА
// ==========================================
const catalogList = document.querySelector("#catalog-list");
const statusText = document.querySelector("#status");
const searchInput = document.querySelector("#search");

function renderCatalog(items) {
    catalogList.replaceChildren();

    for (const item of items) {
        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h2");
        title.textContent = item.name;

        const specs = document.createElement("p");
        specs.textContent = item.specs;

        const description = document.createElement("p");
        description.textContent = item.description;

        card.append(title, specs, description);
        catalogList.append(card);
    }

    if (items.length === 0) {
        statusText.textContent = "Ничего не найдено";
    } else {
        statusText.textContent = "Показано: " + items.length + " из " + catalog.length;
    }
}

// ==========================================
// 4. ВОССТАНОВЛЕНИЕ ПОИСКА И ЗАПУСК
// ==========================================
// Проверяем, есть ли сохраненный запрос в localStorage
const savedQuery = localStorage.getItem("catalogSearchQuery");
if (savedQuery !== null) {
    searchInput.value = savedQuery;
    renderCatalog(filterByText(catalog, savedQuery));
} else {
    renderCatalog(catalog);
}

// Обработчик ввода в поиск
searchInput.addEventListener("input", function() {
    const query = searchInput.value;
    // Сохраняем запрос
    localStorage.setItem("catalogSearchQuery", query);
    // Фильтруем и выводим
    const found = filterByText(catalog, query);
    renderCatalog(found);
});