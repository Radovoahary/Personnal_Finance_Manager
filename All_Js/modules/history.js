import {
    getTransactions,
    getCategories
}
from "../storage.js";
//Page d'historique
export function renderHistory(view) {

    // HTML principal
    view.innerHTML = `

        <h1>📜 Historique</h1>

        <!-- ================= -->
        <!-- FILTRES           -->
        <!-- ================= -->
        <div class="card">

            <!-- TYPE -->
            <select id="filter-type">

                <option value="">
                    Tous les types
                </option>

                <option value="income">
                    Revenus
                </option>

                <option value="expense">
                    Dépenses
                </option>

            </select>

            <!-- CATEGORIE -->
            <select id="filter-category">

                <option value="">
                    Toutes catégories
                </option>

            </select>

            <!-- DATE DEBUT -->
            <input
                type="date"
                id="filter-start"
            >

            <!-- DATE FIN -->
            <input
                type="date"
                id="filter-end"
            >

            <!-- BOUTON -->
            <button id="apply-filters">
                Filtrer
            </button>

        </div>

        <!-- ================= -->
        <!-- KPI               -->
        <!-- ================= -->
        <div class="kpi-container">

            <div class="card kpi-card">
                <h3>Revenus</h3>
                <p id="history-income">0 Ar</p>
            </div>

            <div class="card kpi-card">
                <h3>Dépenses</h3>
                <p id="history-expense">0 Ar</p>
            </div>

            <div class="card kpi-card">
                <h3>Solde</h3>
                <p id="history-balance">0 Ar</p>
            </div>

            <div class="card kpi-card">
                <h3>Moyenne</h3>
                <p id="history-average">0 Ar</p>
            </div>

        </div>

        <!-- ================= -->
        <!-- LISTE             -->
        <!-- ================= -->
        <div id="history-list"></div>
    `;

    // Charger catégories
    loadCategories();

    // Afficher transactions
    applyFilters();

    document.getElementById("apply-filters")
        .addEventListener("click", applyFilters);
}

function loadCategories() {

    // Select
    const select =
        document.getElementById("filter-category");

    // Catégories
    const categories =
        getCategories();

    // Ajouter options
    categories.forEach(category => {

        select.innerHTML += `
        
            <option value="${category.id}">
                ${category.name}
            </option>
        `;
    });
}

//Apliquer les filtres
function applyFilters() {

    // Transactions
    let transactions =
        getTransactions();

    // Valeurs des filtres
    const type =
        document.getElementById("filter-type").value;

    const category =
        document.getElementById("filter-category").value;

    const startDate =
        document.getElementById("filter-start").value;

    const endDate =
        document.getElementById("filter-end").value;
    if (type) {

        transactions =
            transactions.filter(transaction => {

                return transaction.type === type;
            });
    }

    if (category) {

        transactions =
            transactions.filter(transaction => {

                return transaction.categoryId ==
                    Number(category);
            });
    }
    if (startDate) {

        transactions =
            transactions.filter(transaction => {

                return transaction.date >= startDate;
            });
    }
    //Filtre du date de fin
    if (endDate) {

        transactions =
            transactions.filter(transaction => {

                return transaction.date <= endDate;
            });
    }

    // Affichage
    displayTransactions(transactions);

    // KPI
    updateKPI(transactions);
}

//Affichage des trnsactions filtrés
function displayTransactions(transactions) {

    // Container
    const container =
        document.getElementById("history-list");

    // Vider
    container.innerHTML = "";

    // Aucune transaction
    if (transactions.length === 0) {

        container.innerHTML =
            "<p>Aucune transaction</p>";

        return;
    }

    // Pour chaque transaction
    transactions.forEach(transaction => {

        // Carte
        const div =
            document.createElement("div");

        div.className =
            "card history-card";

        // Type texte
        const typeText =
            transaction.type === "income"
                ? "Revenu"
                : "Dépense";

        div.innerHTML = `

            <h3>${transaction.label}</h3>

            <p>
                ${transaction.amount} Ar
            </p>

            <p>
                ${typeText}
            </p>

            <small>
                ${transaction.date}
            </small>
        `;

        container.appendChild(div);
    });
}
//Mettre à jour KPI
function updateKPI(transactions) {

    let income = 0;
    let expense = 0;

    // Calculs
    transactions.forEach(transaction => {

        if (transaction.type === "income") {

            income += transaction.amount;
        }

        else {

            expense += transaction.amount;
        }
    });

    // Solde
    const balance =
        income - expense;

    // Moyenne
    const average =
        transactions.length > 0
            ? (income + expense)
                / transactions.length
            : 0;

    // Affichage
    document.getElementById("history-income")
        .textContent =
        income + " Ar";

    document.getElementById("history-expense")
        .textContent =
        expense + " Ar";

    document.getElementById("history-balance")
        .textContent =
        balance + " Ar";

    document.getElementById("history-average")
        .textContent =
        average.toFixed(0) + " Ar";
}