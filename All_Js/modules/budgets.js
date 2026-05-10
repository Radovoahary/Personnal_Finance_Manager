import { getCategories } from "../storage.js";
import { getTransactions, saveTransactions } from "../storage.js";

export function renderBudget(view)
{
    view.innerHTML = `
        <h1>Budget</h1>

        <div class="card">
            <select id="type">
                <option value="income">Revenu</option>
                <option value="expense">Dépenses</option>
            </select>

            <input type="text" id="label" placeholder="Description">
            <input type="number" id="amount" placeholder="Montant">

            <select id="category"></select>
            <select id="subcategory"></select>

            <input type="date" id="date">

            <button id="add-transaction">Ajouter</button>
        </div>

        <div id="transactions-list"></div>
    `;

    initBudget();
}

function initBudget()
{
    const categorySelect = document.getElementById("category");
    const addButton = document.getElementById("add-transaction");

    if (!categorySelect || !addButton) return;

    loadCategories();
    displayTransactions();

    categorySelect.addEventListener("change", loadSubCategories);
    addButton.addEventListener("click", addTransaction);
}

function loadCategories()
{
    const select = document.getElementById("category");

    if (!select) return;

    const categories = getCategories();

    select.innerHTML = `<option value="">Choisir catégorie</option>`;

    categories.forEach(cat => {
        select.innerHTML += `
            <option value="${cat.id}">
                ${cat.name}
            </option>
        `;
    });
}

function loadSubCategories()
{
    const categorySelect = document.getElementById("category");
    const subSelect = document.getElementById("subcategory");

    if (!categorySelect || !subSelect) return;

    const categoryId = Number(categorySelect.value);

    const categories = getCategories();
    const category = categories.find(c => c.id === categoryId);

    subSelect.innerHTML = "";

    if (!category || !category.subCategories) return;

    category.subCategories.forEach(sub => {
        subSelect.innerHTML += `
            <option value="${sub.id}">
                ${sub.name}
            </option>
        `;
    });
}

function addTransaction()
{
    const label = document.getElementById("label");
    const amount = document.getElementById("amount");
    const category = document.getElementById("category");
    const subcategory = document.getElementById("subcategory");
    const date = document.getElementById("date");
    const type = document.getElementById("type");

    if (!label || !amount || !category || !date)
        return;

    if (!label.value || !amount.value || !category.value || !date.value)
    {
        alert("Champs manquants");
        return;
    }

    const transactions = getTransactions();

    transactions.push({
        id: Date.now(),
        type: type.value,
        label: label.value,
        amount: Number(amount.value),
        categoryId: Number(category.value),
        subCategoryId: Number(subcategory.value),
        date: date.value
    });

    saveTransactions(transactions);

    displayTransactions();
}

function displayTransactions()
{
    const container = document.getElementById("transactions-list");

    if (!container) return;

    const transactions = getTransactions();

    container.innerHTML = "";

    transactions.forEach(t => {
        const div = document.createElement("div");

        div.className = "card";

        div.innerHTML = `
            <strong>${t.label}</strong> - ${t.amount} Ar
            <br>
            <small>${t.date}</small>
            <button data-id="${t.id}" class="delete-trans">
                Supprimer
            </button>
        `;

        container.appendChild(div);
    });

    document.querySelectorAll(".delete-trans").forEach(btn => {
        btn.addEventListener("click", deleteTransaction);
    });
}

function deleteTransaction(event)
{
    const id = Number(event.target.getAttribute("data-id"));

    let transactions = getTransactions();

    transactions = transactions.filter(t => t.id !== id);

    saveTransactions(transactions);

    displayTransactions();
}