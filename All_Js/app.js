import { renderSettings } from "./modules/settings.js";
import { renderBudget } from "./modules/budgets.js";
import { renderDashboard } from "./modules/dashboard.js";
import { renderGoals } from "./modules/goals.js";
import { renderHistory } from "./modules/history.js";
//Evenement d'attente de chargement du html
document.addEventListener("DOMContentLoaded", () => {

    const view = document.getElementById("view");
    const navButtons =
        document.querySelectorAll(".nav-btn");

    // Pour chaque bouton
    navButtons.forEach(button => {

        button.addEventListener("click", () => {
            const viewName =
                button.getAttribute("data-view");
            switch (viewName) {

                case "settings":
                    renderSettings(view);
                    break;

                case "budget":
                    renderBudget(view);
                    break;

                case "dashboard":
                    renderDashboard(view);
                    break;

                case "goals":
                    renderGoals(view);
                    break;

                case "history":
                    renderHistory(view);
                    break;

                default:
                    view.innerHTML =
                        "<h1>Vue introuvable</h1>";
            }
        });
    });

    // Vue par défaut
    renderDashboard(view);

});