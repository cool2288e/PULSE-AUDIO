function toggleCartStatus() {
    const cartWrapper = document.querySelector(".cart-wrapper");
    const cartEmptyBadge = document.querySelector("[data-cart-empty]");
    const orderFormBlock = document.querySelector("[data-order-form]");

    if (!cartWrapper) {
        return;
    }

    if (cartWrapper.children.length > 0) {
        if (cartEmptyBadge) {
            cartEmptyBadge.classList.add("hidden");
        }
        if (orderFormBlock) {
            orderFormBlock.classList.remove("hidden");
        }
    } else {
        if (cartEmptyBadge) {
            cartEmptyBadge.classList.remove("hidden");
        }
        if (orderFormBlock) {
            orderFormBlock.classList.add("hidden");
        }
    }
}