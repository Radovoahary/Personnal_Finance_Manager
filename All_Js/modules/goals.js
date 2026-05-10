import { getGoals, saveGoals } from "../storage.js";
export function renderGoals(view) {

    view.innerHTML = `
    
        <h1>🎯 Objectifs d'épargne</h1>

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

        <!-- LISTE -->
        <div id="goals-list"></div>
    `;
    displayGoals();

    document.getElementById("add-goal")
        .addEventListener("click", addGoal);
}