function calcCartPrice1() {
    const cartWrapper = document.querySelector(".cart-wrapper");
    const totalPriceEl = document.querySelector(".total-price");

    if (!cartWrapper || !totalPriceEl) {
        return;
    }

    const priceElements = cartWrapper.querySelectorAll(".price_currency");
    let priceTotal = 0;

    priceElements.forEach(function (item) {
        const cartItem = item.closest(".cart-entry");
        const amountEl = cartItem ? cartItem.querySelector("[data-counter]") : null;
        const unitPrice = parseInt(item.innerText, 10) || 0;
        const count = amountEl ? (parseInt(amountEl.innerText, 10) || 0) : 0;

        priceTotal += unitPrice * count;
    });

    totalPriceEl.innerText = `${priceTotal} грн`;
}