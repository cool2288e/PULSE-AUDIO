window.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-action]");
    if (!btn) {
        return;
    }

    const action = btn.dataset.action;
    if (action !== "plus" && action !== "minus") {
        return;
    }

    const counterWrapper = btn.closest("[data-counter-box]");
    if (!counterWrapper) {
        return;
    }

    const counter = counterWrapper.querySelector("[data-counter]");
    let currentValue = parseInt(counter.innerText, 10);

    if (action === "plus") {
        counter.innerText = ++currentValue;
    }

    if (action === "minus") {
        if (currentValue > 1) {
            counter.innerText = --currentValue;
        } else if (btn.closest(".cart-wrapper")) {
            const cartItem = btn.closest(".cart-entry");
            if (cartItem) {
                cartItem.remove();
            }
            if (typeof refreshCartEmpty === "function") {
                refreshCartEmpty();
            }
        }
    }

    if (typeof updateOrderTotal === "function") {
        updateOrderTotal();
    }
});