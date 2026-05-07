import { getCategories } from "../storage.js";
import { getTransactions , saveTransactions} from "../storage.js";

export function renderBudget(view)
{
    view.innerHtml = `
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
    <div id="transactions-list"></div>`;
    loadCategories();
    displayTransactions();

    document.getElementById("add-transaction") .addEventListener("click", addTransaction);
    document.getElementById("category") .addEventListener("change", loadSubCategories);
}

function loadCategories()
{
    const catId = Number(document.getElementById("category").value);
    const categories = getCategories();
    const category = categories.find(c => c.id === catId);
    const select = document.getElementById("subcategory");
    select.innerHTML = "";
    if (!category) return;
    category.subCategories.forEach(sub => {
        select.innerHTML += `<option value="${sub.id}">${sub.name}</option>`;
    });
}

function addTransaction()
{
    const type = document.getElementById("type").value;
    const label = document.getElementById("label").value;
    const amount = Number(document.getElementById("amount").value);
    const categoryId = Number(document.getElementById("category").value);
    const subCategoryId = Number(document.getElementById("subcategory").value);
    const date = document.getElementById("date").value;

    if (!label || !amount || !categoryId || !date)
    {
        alert("champs manquant ! ");
        return;
    }

    const transactions = getTransactions();
    const newTransaction = {
        id: Date.now(),
        type, 
        label, 
        amount,
        categoryId,
        subCategoryId,
        date
    };

    transactions.push(newTransaction);
    saveTransactions(transactions);
    displayTransactions();
}

function displayTransactions()
{
    const container = document.getElementById("transactions-list");
    const transactions = getTransactions();
    container.innerText = "";
    transactions.forEach(t => {
        const div = document.createElement("div");
        div.className = "card";
        div.innerHTML = `<strong>${t.label} </strong> - ${t.amount} Ar 
        <br>
        <small>${t.date}</small>
        <button data-id="${t.id}" class="delete-trans"></button>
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
    displayTransctions();
}