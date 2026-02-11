const tripContainer = document.getElementById("tripCardsContainer");

// Load saved trips from localStorage
let savedTrips = JSON.parse(localStorage.getItem("savedTrips")) || [];

function renderTrips() {
  tripContainer.innerHTML = "";

  if (savedTrips.length === 0) {
    tripContainer.innerHTML = `<p>No saved trips yet. Go explore the <a href="moodboard.html">Mood Board</a>!</p>`;
    return;
  }

  savedTrips.forEach((trip, index) => {
    const card = document.createElement("div");
    card.classList.add("trip-card");

    card.innerHTML = `
      <img src="${trip.image || trip}" alt="Trip ${index + 1}" />
      <div class="trip-card-content">
        <h3>${trip.title || "Custom Trip"}</h3>
        <p>${trip.description || "Your saved travel inspiration or planned itinerary."}</p>
      </div>
      <div class="trip-actions">
        <button class="edit-btn"><i class="fa-solid fa-pen"></i> Edit</button>
        <button class="delete-btn"><i class="fa-solid fa-trash"></i> Delete</button>
        <button class="export-btn"><i class="fa-solid fa-file-export"></i> Export</button>
      </div>
    `;

    // Button functionalities
    card.querySelector(".delete-btn").addEventListener("click", () => {
      savedTrips.splice(index, 1);
      localStorage.setItem("savedTrips", JSON.stringify(savedTrips));
      renderTrips();
    });

    card.querySelector(".edit-btn").addEventListener("click", () => {
      const newTitle = prompt("Edit trip name:", trip.title || "Custom Trip");
      if (newTitle) {
        if (typeof trip === "string") trip = { image: trip };
        trip.title = newTitle;
        savedTrips[index] = trip;
        localStorage.setItem("savedTrips", JSON.stringify(savedTrips));
        renderTrips();
      }
    });

    card.querySelector(".export-btn").addEventListener("click", () => {
      exportTrip(trip);
    });

    tripContainer.appendChild(card);
  });
}

function exportTrip(trip) {
  const tripData = {
    title: trip.title || "My Saved Trip",
    description: trip.description || "Planned itinerary exported from Trip Planner",
    image: trip.image || trip,
    date: new Date().toLocaleDateString(),
  };

  const blob = new Blob([JSON.stringify(tripData, null, 2)], {
    type: "application/json",
  });

  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${tripData.title.replace(/\s+/g, "_")}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

renderTrips();
