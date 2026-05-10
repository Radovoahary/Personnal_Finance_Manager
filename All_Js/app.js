import { renderSettings } from "./modules/settings.js";
import { renderBudget } from "./modules/budgets.js";
import { renderDashboard } from "./modules/dashboard.js";
import { renderGoals } from "./modules/goals.js";
import { renderHistory } from "./modules/history.js";

switch (viewName)
{
    case "settings":
    renderSettings(view)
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

}

