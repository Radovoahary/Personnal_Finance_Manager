const CATEGORY_KEY = "pfm-categories";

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