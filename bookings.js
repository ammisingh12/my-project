// Tab switching
const tabButtons = document.querySelectorAll(".tab-btn");
const forms = document.querySelectorAll(".search-form");
const resultsContainer = document.getElementById("resultsContainer");

tabButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Switch active tab
    tabButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    // Show correct form
    forms.forEach((form) => form.classList.remove("active"));
    document.getElementById(btn.dataset.tab).classList.add("active");

    // Clear results
    resultsContainer.innerHTML = "";
  });
});

// Dummy data for results
const dummyData = {
  flights: [
    { name: "Air India", route: "Delhi → Mumbai", price: "$120" },
    { name: "IndiGo", route: "Delhi → Goa", price: "$90" },
  ],
  hotels: [
    { name: "Taj Palace", route: "Delhi", price: "$150/night" },
    { name: "Marriott", route: "Goa", price: "$130/night" },
  ],
  trains: [
    { name: "Rajdhani Express", route: "Delhi → Mumbai", price: "$60" },
    { name: "Goa Express", route: "Delhi → Goa", price: "$55" },
  ],
  buses: [
    { name: "Volvo Sleeper", route: "Delhi → Jaipur", price: "$30" },
    { name: "RedBus AC", route: "Delhi → Manali", price: "$35" },
  ],
};

// Handle form submission
forms.forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const type = form.id;
    const data = dummyData[type] || [];

    resultsContainer.innerHTML = "";
    if (data.length === 0) {
      resultsContainer.innerHTML = "<p>No results found.</p>";
      return;
    }

    data.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("result-card");
      card.innerHTML = `
        <h3>${item.name}</h3>
        <p>${item.route}</p>
        <p><strong>Price:</strong> ${item.price}</p>
        <button>Book Now</button>
      `;
      resultsContainer.appendChild(card);
    });

    document.querySelector(".results").scrollIntoView({ behavior: "smooth" });
  });
});
