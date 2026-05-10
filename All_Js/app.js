import { renderSettings } from "./modules/settings.js";
import { renderBudget } from "./modules/budgets.js";
import { renderDashboard } from "./modules/dashboard.js";
switch (viewName)
{
    case "settings":
    renderSettings(view)
    break;
    case "dashboard":
    renderDashboard(view);
    break;
}

