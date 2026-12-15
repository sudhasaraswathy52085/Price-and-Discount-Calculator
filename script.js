function calculate() {
    const priceInput = document.getElementById("price");
    const discountInput = document.getElementById("discount");
    const resultBox = document.getElementById("result-box");
    const finalSpan = document.getElementById("final");
    const savedSpan = document.getElementById("saved");

    const price = parseFloat(priceInput.value);
    const discount = discountInput.value.trim() === "" ? 0 : parseFloat(discountInput.value);

    if (Number.isNaN(price) || price < 0 || Number.isNaN(discount) || discount < 0 || discount > 100) {
        resultBox.hidden = true;
        alert("Enter a valid price (0 or more) and a discount between 0 and 100.");
        return;
    }

    const discountAmount = (price * discount) / 100;
    const finalPrice = price - discountAmount;

    finalSpan.textContent = finalPrice.toFixed(2);
    savedSpan.textContent = discountAmount.toFixed(2);
    resultBox.hidden = false;
}

document.getElementById("resetbtn").addEventListener("click", () => {
    const priceInput = document.getElementById("price");
    priceInput.value = "";
    document.getElementById("discount").value = "";
    document.getElementById("final").textContent = "0.00";
    document.getElementById("saved").textContent = "0.00";
    document.getElementById("result-box").hidden = true;
    priceInput.focus();
})