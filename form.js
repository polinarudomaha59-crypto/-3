const unitValue = 100; // Условная польза за 1 кг
const extraValue = 50; // Бонус

function getResult(quantityText) {
    if (quantityText.trim() === "") return "Укажите количество";

    const quantity = Number(quantityText);
    if (isNaN(quantity)) return "Введите число";
    if (quantity <= 0 || !Number.isInteger(quantity)) return "Нужно положительное целое количество";

    const total = quantity * unitValue + extraValue;
    return "Итог: " + total + " баллов пользы.";
}

const form = document.querySelector("#orderForm");
const result = document.querySelector("#result");

// Очистка при вводе
form.addEventListener("input", function() {
    result.textContent = "";
});

form.addEventListener("submit", function(event) {
    event.preventDefault();
    const quantityText = document.querySelector("#quantity").value;
    const select = document.querySelector("#item");
    const itemName = select.options[select.selectedIndex].text;

    result.textContent = itemName + ". " + getResult(quantityText);
});