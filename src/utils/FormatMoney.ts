export const formatMoney = (moneyInCents: number) => {
    const dollars = moneyInCents / 100;
    const formattedDollars = dollars.toFixed(2);
    return formattedDollars;
}