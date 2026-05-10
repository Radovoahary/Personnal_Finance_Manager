//Formatter montant
export function formatMoney(amount) {

    return new Intl.NumberFormat(
        "fr-FR",
        {
            style: "currency",
            currency: "MGA",
            maximumFractionDigits: 0
        }

    ).format(amount);
}
