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
}