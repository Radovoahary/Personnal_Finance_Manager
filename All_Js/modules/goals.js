import { getGoals, saveGoals } from "../storage.js";
export function renderGoals(view) {

    view.innerHTML = `
    
        <h1>Objectifs d'épargne</h1>

        <!-- FORMULAIRE -->
        <div class="card">

            <input 
                type="text"
                id="goal-name"
                placeholder="Nom objectif"
            >

            <input 
                type="number"
                id="goal-target"
                placeholder="Montant cible"
            >

            <input 
                type="date"
                id="goal-deadline"
            >

            <button id="add-goal">
                Ajouter objectif
            </button>

        </div>

        <!-- Liste -->
        <div id="goals-list"></div>
    `;
    displayGoals();

    document.getElementById("add-goal")
        .addEventListener("click", addGoal);
}
//Fonction pour ajouter un Objectif
function addGoal() {

    const name =
        document.getElementById("goal-name").value;

    const targetAmount =
        Number(document.getElementById("goal-target").value);

    const deadline =
        document.getElementById("goal-deadline").value;

    // Vérification
    if (!name || !targetAmount) {

        alert("Champs requis");

        return;
    }

    const goals = getGoals();

    // Nouvel objectif
    const newGoal = {

        id: Date.now(),

        name,

        targetAmount,

        savedAmount: 0,

        deadline,

        deposits: [],

        status: "active"
    };

    goals.push(newGoal);

    saveGoals(goals);

    displayGoals();
}
//Afficher les objectifs
function displayGoals() {

    const container =
        document.getElementById("goals-list");

    const goals = getGoals();

    container.innerHTML = "";

    goals.forEach(goal => {

        // Pourcentage progression
        const percent =
            Math.min(
                (goal.savedAmount / goal.targetAmount) * 100,
                100
            );

        // Carte
        const div = document.createElement("div");

        div.className = "card goal-card";

        div.innerHTML = `

            <h3>${goal.name}</h3>

            <p>
                ${goal.savedAmount} Ar /
                ${goal.targetAmount} Ar
            </p>

            <!-- BARRE -->
            <div class="progress-bar">

                <div 
                    class="progress-fill"
                    style="width:${percent}%"
                ></div>

            </div>

            <p>${percent.toFixed(1)}%</p>

            <!-- DEPOT -->
            <input
                type="number"
                placeholder="Montant dépôt"
                id="deposit-${goal.id}"
            >

            <button
                data-id="${goal.id}"
                class="deposit-btn"
            >
                Déposer
            </button>

            <button
                data-id="${goal.id}"
                class="delete-goal"
            >
                Supprimer
            </button>
        `;

        container.appendChild(div);
    });

    // Events dépôt
    document.querySelectorAll(".deposit-btn")
        .forEach(btn => {

            btn.addEventListener("click", depositMoney);
        });

    // Events suppression
    document.querySelectorAll(".delete-goal")
        .forEach(btn => {

            btn.addEventListener("click", deleteGoal);
        });
}
function depositMoney(event) {

    const id =
        Number(event.target.getAttribute("data-id"));

    const input =
        document.getElementById(`deposit-${id}`);

    const amount = Number(input.value);

    // Vérification
    if (!amount || amount <= 0) {

        alert("Montant invalide");

        return;
    }

    const goals = getGoals();

    // Trouver objectif
    const goal =
        goals.find(g => g.id === id);

    // Ajouter argent
    goal.savedAmount += amount;

    // Historique dépôt
    goal.deposits.push({

        amount,

        date: new Date().toISOString()
    });

    // Si objectif atteint(Verification)
    if (goal.savedAmount >= goal.targetAmount) {

        goal.status = "completed";
    }

    saveGoals(goals);

    displayGoals();
}
//Supprimer objectif
function deleteGoal(event) {

    const id =
        Number(event.target.getAttribute("data-id"));

    let goals = getGoals();

    goals = goals.filter(g => g.id !== id);

    saveGoals(goals);

    displayGoals();
}

