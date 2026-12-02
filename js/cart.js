const cartWrapper = document.querySelector(".cart-wrapper");
const cartEmpty = document.getElementById("cart-empty");
const orderTotal = document.getElementById("order-total");
const orderForm = document.getElementById("order-form");
const lastNameInput = document.getElementById("last-name-input");
const firstNameInput = document.getElementById("first-name-input");
const phoneInput = document.getElementById("phone-input");
const cityInput = document.getElementById("city-input");
const orderFeedback = document.getElementById("order-feedback");

window.addEventListener("click", function (event) {
    if (event.target.hasAttribute("data-cart")) {
        const card = event.target.closest(".item-card");

        const productInfo = {
            id: card.dataset.code,
            imgSrc: card.querySelector(".item-img").getAttribute("src"),
            title: card.querySelector(".item-name").innerText,
            spec: card.querySelector(".item-spec").innerText,
            price: parseInt(card.querySelector("[data-price]").dataset.price, 10),
            counter: parseInt(card.querySelector("[data-counter]").innerText, 10)
        };

        console.log(productInfo);

        const itemInCart = cartWrapper.querySelector(`[data-cart-code="${productInfo.id}"]`);
        if (itemInCart) {
            const counterEl = itemInCart.querySelector("[data-counter]");
            counterEl.innerText = parseInt(counterEl.innerText, 10) + productInfo.counter;
        } else {
            const cartItemHTML = `
                <div class="cart-entry" data-cart-code="${productInfo.id}" data-price="${productInfo.price}">
                    <div style="display:flex; gap:10px; align-items:center;">
                        <img src="${productInfo.imgSrc}" alt="${productInfo.title}" style="width:48px; height:48px; object-fit:cover; border-radius:6px;">
                        <div>
                            <div class="cart-entry-title">${productInfo.title}</div>
                            <div class="cart-entry-price">${productInfo.spec} • ${productInfo.price} грн</div>
                        </div>
                    </div>
                    <div class="counter-box" data-counter-box>
                        <button type="button" class="counter-btn" data-action="minus">-</button>
                        <span class="counter-value" data-counter>${productInfo.counter}</span>
                        <button type="button" class="counter-btn" data-action="plus">+</button>
                    </div>
                </div>
            `;
            cartWrapper.insertAdjacentHTML("beforeend", cartItemHTML);
        }

        card.querySelector("[data-counter]").innerText = "1";
        orderFeedback.classList.add("hidden");
        refreshCartEmpty();
        updateOrderTotal();
    }
});

function refreshCartEmpty() {
    cartEmpty.classList.toggle("hidden", cartWrapper.children.length > 0);
}

function updateOrderTotal() {
    const entries = cartWrapper.querySelectorAll(".cart-entry");
    let total = 0;

    entries.forEach(function (entry) {
        const price = parseInt(entry.dataset.price, 10);
        const qty = parseInt(entry.querySelector("[data-counter]").innerText, 10);
        total += price * qty;
    });

    orderTotal.textContent = `${total} грн`;
}

orderForm.addEventListener("submit", function (event) {
    event.preventDefault();

    if (cartWrapper.children.length === 0) {
        orderFeedback.textContent = "Спочатку додайте товар у кошик";
        orderFeedback.classList.remove("hidden");
        return;
    }

    const lastName = lastNameInput.value.trim();
    const firstName = firstNameInput.value.trim();
    const phone = phoneInput.value.trim();
    const city = cityInput.value.trim();
    const totalSum = orderTotal.textContent;

    orderFeedback.textContent = `Замовлення на суму ${totalSum} оформлено для ${lastName} ${firstName} (${city}). Зв'яжемося за номером ${phone}.`;
    orderFeedback.classList.remove("hidden");

    cartWrapper.innerHTML = "";
    orderForm.reset();
    refreshCartEmpty();
    updateOrderTotal();
});
