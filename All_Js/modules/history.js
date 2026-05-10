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