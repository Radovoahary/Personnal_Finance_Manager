const CATEGORY_KEY = "pfm-categories";
const TRANSACTION_KEY = "pfm-transaction";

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