// Imports
import { renderDashboard } from "./modules/dashboard.js";
import { renderBudget } from "./modules/budgets.js";
import { renderUpcoming } from "./modules/upcoming.js";
import { renderGoals } from "./modules/goals.js";
import { renderHistory } from "./modules/history.js";
import { renderSettings } from "./modules/settings.js";

document.addEventListener("DOMContentLoaded", () => {

    // Zone principale
    const view = document.getElementById("view");

    // Boutons navigation
    const navButtons =
        document.querySelectorAll(".nav-btn");

    navButtons.forEach(button => {

        button.addEventListener("click", () => {

            const viewName =
                button.getAttribute("data-view");

            switch (viewName)
            {
                case "dashboard":
                    renderDashboard(view);
                    break;

                case "budget":
                    renderBudget(view);
                    break;

                case "upcoming":
                    renderUpcoming(view);
                    break;

                case "goals":
                    renderGoals(view);
                    break;

                case "history":
                    renderHistory(view);
                    break;

                case "settings":
                    renderSettings(view);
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
