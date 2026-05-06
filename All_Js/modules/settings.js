import { getCategories, saveCategories } from "../storage.js";

export function renderSettings(view) {
    view.innerHTML = `
        <h1>Paramètres</h1>
        <div class="card">
            <h3>Ajouter une catégorie</h3>

            <input type="text" id="cat-name" placeholder="Nom de la catégorie">

            <input type="color" id="cat-color" value="#504D9C">

            <button id="add-cat">Ajouter</button>
        </div>

        <!-- Liste -->
        <div id="categories-list"></div>
    `;
    displayCategories();

    document.getElementById("add-cat").addEventListener("click", addCategory);
}
function displayCategories() {

    const container = document.getElementById("categories-list");
    const categories = getCategories();

    container.innerHTML = "";

    categories.forEach(cat => {

        const div = document.createElement("div");
        div.className = "card";

        div.innerHTML = `
            <h3 style="color:${cat.color}">
                ${cat.name}
            </h3>

            <!-- INPUT SOUS-CATEGORIE -->
            <input type="text" placeholder="Nouvelle sous-catégorie" id="sub-${cat.id}">

            <button data-id="${cat.id}" class="add-sub">
                Ajouter
            </button>

            <!-- LISTE DES SOUS-CATEGORIES -->
            <ul id="list-${cat.id}">
                ${cat.subCategories.map(sub => `
                    <li>
                        ${sub.name}
                        <button data-cat="${cat.id}" data-sub="${sub.id}" class="delete-sub">
                            Supprimer
                        </button>
                    </li>
                `).join("")}
            </ul>

            <button data-id="${cat.id}" class="delete-btn">
                Supprimer catégorie
            </button>
        `;

        container.appendChild(div);
    });

    // EVENTS
    document.querySelectorAll(".add-sub").forEach(btn => {
        btn.addEventListener("click", addSubCategory);
    });

    document.querySelectorAll(".delete-sub").forEach(btn => {
        btn.addEventListener("click", deleteSubCategory);
    });

    document.querySelectorAll(".delete-btn").forEach(btn => {
        btn.addEventListener("click", deleteCategory);
    });
}

function addCategory() {

    const name = document.getElementById("cat-name").value;
    const color = document.getElementById("cat-color").value;
    if (name === "") {
        alert("Nom requis !");
        return;
    }

    const categories = getCategories();
    const newCategory = {
        id: Date.now(),
        name: name,
        color: color,
        subCategories: []
    };

    categories.push(newCategory);

    // Sauvegarde
    saveCategories(categories);
    displayCategories();
}

function deleteCategory(event) {

    const id = Number(event.target.getAttribute("data-id"));

    let categories = getCategories();
    categories = categories.filter(cat => cat.id !== id);

    saveCategories(categories);

    displayCategories();
}

function addSubCategory(event) {
    const catId = Number(event.target.getAttribute("data-id"));

    const input = document.getElementById(`sub-${catId}`);

    const name = input.value;

    if (name === "") {
        alert("Nom requis !");
        return;
    }

    const categories = getCategories();

    // Finding the right categorie
    const category = categories.find(c => c.id === catId);

    const newSub = {
        id: Date.now(),
        name: name
    };

    category.subCategories.push(newSub);

    saveCategories(categories);

    displayCategories();
}

function deleteSubCategory(event) {

    const catId = Number(event.target.getAttribute("data-cat"));
    const subId = Number(event.target.getAttribute("data-sub"));

    const categories = getCategories();

    const category = categories.find(c => c.id === catId);

    // Filtrage des sous-catégories
    category.subCategories = category.subCategories.filter(
        sub => sub.id !== subId
    );

    saveCategories(categories);

    displayCategories();
}

