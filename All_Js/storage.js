const CATEGORY_KEY = "pfm-categories";
const TRANSACTION_KEY = "pfm-transaction";
const UPCOMING_KEY = "pfm_upcoming";
export function getUpcoming()
{
    const data = localStorage.getItem(UPCOMING_KEY);

    if (!data) return [];

    return JSON.parse(data);
}

// sauvegarder dépenses à venir
export function saveUpcoming(upcoming)
{
    localStorage.setItem(
        UPCOMING_KEY,
        JSON.stringify(upcoming)
    );
}
export function getCategories()
{
    const data = localStorage.getItem(CATEGORY_KEY);
    if (!data)
    {
        return [];
    }

    return JSON.parse(data);
}
export function saveCategories(categories)
{
    //Conversion en JSON et sauvegarde
    localStorage.setItem(CATEGORY_KEY, JSON.stringify(categories));
}

//Pour les transactions
export function getTransactions()
{
    const data = localStorage.getItem(TRANSACTION_KEY);
    if (!data) return [];
    return JSON.parse(data);
}

export function saveTransactions(transactions)
{
    localStorage.setItem(TRANSACTION_KEY, JSON.stringify(transactions));
}
//Clé objectifs/goals
const GOAL_KEY = "pfm_goals";
export function getGoals() {

    const data = localStorage.getItem(GOAL_KEY);

    if (!data) return [];

    return JSON.parse(data);
}
export function saveGoals(goals) {

    localStorage.setItem(GOAL_KEY, JSON.stringify(goals));
}