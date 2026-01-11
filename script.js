document.addEventListener("DOMContentLoaded", () => {

  const searchInput = document.getElementById("searchInput");
  const sortSelect = document.getElementById("sortSelect");
  const container = document.querySelector(".cards-container");

  let cards = Array.from(container.querySelectorAll(".restaurant-card"));

  function applyFilters() {
    const query = searchInput.value.toLowerCase().trim();
    const sortValue = sortSelect.value;

    let filteredCards = cards.filter(card => {
      const name = card.querySelector("h3").innerText.toLowerCase();
      const cuisines = card.querySelector(".cuisines").innerText.toLowerCase();
      return name.includes(query) || cuisines.includes(query);
    });

    
    if (sortValue === "ratingHigh") {
      filteredCards.sort(
        (a, b) => b.dataset.rating - a.dataset.rating
      );
    }

    if (sortValue === "ratingLow") {
      filteredCards.sort(
        (a, b) => a.dataset.rating - b.dataset.rating
      );
    }

    container.innerHTML = "";
    filteredCards.forEach(card => {
      card.style.display = "block"; 
      container.appendChild(card);
    });
  }

  // EVENTS
  searchInput.addEventListener("input", applyFilters);
  sortSelect.addEventListener("change", applyFilters);

});
