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
            <p id="income-total">0 Ar</p>
        </div>

        <!-- Dépense -->
        <div class="card kpi-card">
            <h3>Dépenses</h3>
            <p id="expense-total">0 Ar</p>
        </div>

        <!-- Solde -->
        <div class="card kpi-card">
            <h3>Solde</h3>
            <p id="balance-total">0 Ar</p>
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

    </div>
    
    `;

    loadDashboardData();

    // Dessiner graphique
    drawExpenseChart();
}

function loadDashboardData()
{
    const transactions = getTransactions();

    let income = 0;
    let expense = 0;

    transactions.forEach(transaction => {

        if (transaction.type === "income")
        {
            income += transaction.amount;
        }
        else
        {
            expense += transaction.amount;
        }
    });

    const balance = income - expense;

    //Affichage
    document.getElementById("income-total").textContent =
        income + " Ar";

    document.getElementById("expense-total").textContent =
        expense + " Ar";

    document.getElementById("balance-total").textContent =
        balance + " Ar";

    document.getElementById("transaction-count").textContent =
        transactions.length;
}

function drawExpenseChart()
{
    const canvas =
        document.getElementById("expense-chart");

    if (!canvas) return;

    const ctx = canvas.getContext("2d");

    const transactions = getTransactions();

    const categories = getCategories();

    //Pour stocker les montant
    const categoryTotals = {};

    transactions.forEach(transaction => {

        if (transaction.type !== "expense") return;

        //Ajouter le montant
        if (!categoryTotals[transaction.categoryId])
        {
            categoryTotals[transaction.categoryId] = 0;
        }

        categoryTotals[transaction.categoryId] +=
            transaction.amount;
    });

    //Centre du cercle
    const centerX = 150;
    const centerY = 150;

    const radius = 100;

    let startAngle = 0;

    const totalExpense =
        Object.values(categoryTotals)
        .reduce((a, b) => a + b, 0);

    // Eviter division par 0
    if (totalExpense === 0)
    {
        ctx.fillStyle = "#2A2250";

        ctx.beginPath();

        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);

        ctx.fill();

        return;
    }

    for (const categoryId in categoryTotals)
    {
        const amount = categoryTotals[categoryId];

        //Angle
        const sliceAngle =
            (amount / totalExpense) * Math.PI * 2;

        const category =
            categories.find(c => c.id == categoryId);

        ctx.fillStyle =
            category ? category.color : "#FFFFFF";

        ctx.beginPath();

        ctx.moveTo(centerX, centerY);

        ctx.arc(
            centerX,
            centerY,
            radius,
            startAngle,
            startAngle + sliceAngle
        );

        ctx.closePath();

        ctx.fill();

        //Mise à jour de l'angle
        startAngle += sliceAngle;
    }

    // Trou du donut
    ctx.fillStyle = "#07031C";

    ctx.beginPath();

    ctx.arc(centerX, centerY, 50, 0, Math.PI * 2);

    ctx.fill();
}