import { getTransactions } from "../storage.js";
import { getCategories } from "../storage.js";

export function renderDashboard(view)
{
    view.innerHTML = `
    <h1>Dashboard</h1>
    <div class="kpi-container">
        <!-- Revenu -->
        <div class="card kpi-card">
            <h3>Revenus</h3>
            <p id="income-total">0 ar</p>
        </div>

        <!-- Dépense -->
         <div class="card kpi-card">
            <h3>Dépense</h3>
            <p id="expense-total">0 ar</p>
         </div>

         <!-- Solde -->
          <div class="card kpi-card">
            <h3>Solde</h3>
            <p id="balance-total">0 ar</p>
          </div>

          <!-- Transactions -->
           <div class="card kpi-card">
                <h3>Transactions</h3>
                <p id="transaction-count">0</p>
           </div>
    </div>

    <!-- Graphique -->
    <div class="card"> 
        <h2>Répartition des dépenses</h2>
        <!-- Canvas -->
         <canvas id="expense-chart" width="300" height="300"></canvas>
    </div>`;

    loadDashboard();
    // Dessiner graphique
    drawExpensiveChart();
}