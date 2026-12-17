
export function formatPrice(amount) {
    return `GH₵ ${Number(amount).toFixed(2)}`;
}

export function basketTotal(basket) {
    return basket.reduce((sum, line) => {
        return sum + line.fabric.price * line.yards;
    }, 0);
}

export function filterFabric(list, text) {
    const search = text.trim().toLowerCase();

    return list.filter(fabric =>
        fabric.name.trim().toLowerCase().includes(search)
    );
}
