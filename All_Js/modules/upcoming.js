import {
    getCategories,
    getUpcoming,
    saveUpcoming
}
from '../storage.js';

export function renderUpcoming(view)
{
    view.innerHTML = `
    
    <h1>Dépenses à venir</h1>

    <div class="card">

        <input
            type="text"
            id="upcoming-label"
            placeholder="Nom de la charge"
        >

        <input
            type="number"
            id="upcoming-amount"
            placeholder="Montant"
        >

        <select id="upcoming-category">
            <option value="">Choisir catégorie</option>
        </select>

        <select id="upcoming-frequency">

            <option value="monthly">
                Mensuelle
            </option>

            <option value="yearly">
                Annuelle
            </option>

        </select>

        <input
            type="date"
            id="upcoming-date"
        >

        <button id="add-upcoming">
            Ajouter
        </button>

    </div>

    <div id="upcoming-list"></div>
    
    `;

    loadCategories();

    displayUpcoming();

    document
        .getElementById("add-upcoming")
        .addEventListener("click", addUpcoming);
}

function loadCategories()
{
    const categories = getCategories();

    const select =
        document.getElementById("upcoming-category");

    categories.forEach(category => {

        select.innerHTML += `
        
        <option value="${category.id}">
            ${category.name}
        </option>
        
        `;
    });
}

function addUpcoming()
{
    const label =
        document.getElementById("upcoming-label").value;

    const amount =
        Number(
            document.getElementById("upcoming-amount").value
        );

    const categoryId =
        Number(
            document.getElementById("upcoming-category").value
        );

    const frequency =
        document.getElementById("upcoming-frequency").value;

    const nextDate =
        document.getElementById("upcoming-date").value;

    if (!label || !amount || !categoryId || !nextDate)
    {
        alert("Champs manquants");
        return;
    }

    const upcoming = getUpcoming();

    const newUpcoming = {

        id: Date.now(),

        label,

        amount,

        categoryId,

        frequency,

        nextDate,

        autoDebit: false
    };

    upcoming.push(newUpcoming);

    saveUpcoming(upcoming);

    displayUpcoming();
}

function displayUpcoming()
{
    const container =
        document.getElementById("upcoming-list");

    const upcoming = getUpcoming();

    const categories = getCategories();

    container.innerHTML = "";

    upcoming.forEach(item => {

        const category =
            categories.find(
                c => c.id === item.categoryId
            );

        const div = document.createElement("div");

        div.className = "card";

        div.innerHTML = `
        
        <h3>
            ${item.label}
        </h3>

        <p>
            ${item.amount} Ar
        </p>

        <p>
            ${category ? category.name : "Inconnue"}
        </p>

        <p>
            ${item.frequency === "monthly"
                ? "Mensuelle"
                : "Annuelle"}
        </p>

        <p>
            ${item.nextDate}
        </p>

        <button
            data-id="${item.id}"
            class="delete-upcoming"
        >
            Supprimer
        </button>
        
        `;

        container.appendChild(div);
    });

    document
        .querySelectorAll(".delete-upcoming")
        .forEach(button => {

            button.addEventListener(
                "click",
                deleteUpcoming
            );
        });
}

function deleteUpcoming(event)
{
    const id =
        Number(
            event.target.getAttribute("data-id")
        );

    let upcoming = getUpcoming();

    upcoming = upcoming.filter(
        item => item.id !== id
    );

    saveUpcoming(upcoming);

    displayUpcoming();
}