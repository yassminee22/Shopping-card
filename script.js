
const listProducts = document.querySelector(".list-products");
const totalPriceElement = document.querySelector(".total");

function updateTotalPrice() {
  let total = 0;
  const cards = document.querySelectorAll(".card");
  
  cards.forEach(card => {
    const qte = parseInt(card.querySelector(".quantity").innerText);
    const price = parseInt(card.querySelector(".unit-price").innerText);
    total += qte * price;
  });
  
  totalPriceElement.innerText = total + " $";
}

listProducts.addEventListener("click", (e) => {
  const target = e.target;

  // Plus Button 
  if (target.classList.contains("fa-plus-circle")) {
    let qteSpan = target.nextElementSibling;
    qteSpan.innerText = parseInt(qteSpan.innerText) + 1;
    updateTotalPrice();
  }

  // Minus Button 
  if (target.classList.contains("fa-minus-circle")) {
    let qteSpan = target.previousElementSibling;
    let currentQte = parseInt(qteSpan.innerText);
    if (currentQte > 0) {
      qteSpan.innerText = currentQte - 1;
      updateTotalPrice();
    }
  }

  // Delete Button 
  if (target.classList.contains("fa-trash-alt")) {
    // We remove the closest ancestor that is an item card
    target.closest(".card").remove();
    updateTotalPrice();
  }

  // Heart Button 
  if (target.classList.contains("fa-heart")) {
    target.classList.toggle("text-danger"); // This turns it red 
  }
});
