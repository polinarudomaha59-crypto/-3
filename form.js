// =====================================================================
// 1. НАСТРОЙКИ (Цена за игру и доставка)
// =====================================================================
const unitValue = 1500; // Цена за 1 игру
const extraValue = 300; // Доставка

// Функция расчета
function getResult(quantityText, unitValue, extraValue) {
    // Проверка на пустоту
    if (quantityText.trim() === "") {
        return "Укажите количество";
    }

    const quantity = Number(quantityText);

    // Проверка на число
    if (isNaN(quantity)) {
        return "Введите число";
    }

    // Проверка на положительное целое
    if (quantity <= 0 || !Number.isInteger(quantity)) {
        return "Нужно положительное целое количество";
    }

    // Расчет
    const total = quantity * unitValue + extraValue;
    return "Итог: " + total + " руб.";
}

// =====================================================================
// 2. ОБРАБОТКА ФОРМЫ
// =====================================================================
const form = document.querySelector("#orderForm");
const result = document.querySelector("#result");

// Очищаем старый результат при любом изменении в форме
form.addEventListener("input", function() {
    result.textContent = "";
});

// Обработка отправки
form.addEventListener("submit", function(event) {
    event.preventDefault(); // Отменяем перезагрузку страницы

    const quantityText = document.querySelector("#quantity").value;

    const select = document.querySelector("#item");
    const itemName = select.options[select.selectedIndex].text;

    const message = getResult(quantityText, unitValue, extraValue);

    // Выводим результат
    result.textContent = itemName + ". " + message;
});