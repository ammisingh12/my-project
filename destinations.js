// Destination Data
const destinations = [
  {
    id: 1,
    name: "Bali, Indonesia",
    image: "https://images.pexels.com/photos/2233416/pexels-photo-2233416.jpeg?auto=compress&cs=tinysrgb&w=600",
    budget: "mid",
    duration: "medium",
    activity: "beach",
    link: "#"
  },
  {
    id: 2,
    name: "Paris, France",
    image: "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=600",
    budget: "high",
    duration: "medium",
    activity: "heritage",
    link: "#"
  },
  {
    id: 3,
    name: "Manali, India",
    image: "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg?auto=compress&cs=tinysrgb&w=600",
    budget: "low",
    duration: "short",
    activity: "mountain",
    link: "#"
  },
  {
    id: 4,
    name: "Dubai, UAE",
    image: "https://images.pexels.com/photos/313782/pexels-photo-313782.jpeg?auto=compress&cs=tinysrgb&w=600",
    budget: "high",
    duration: "short",
    activity: "shopping",
    link: "#"
  },
  {
    id: 5,
    name: "Jaipur, India",
    image: "https://images.pexels.com/photos/1629212/pexels-photo-1629212.jpeg?auto=compress&cs=tinysrgb&w=600",
    budget: "low",
    duration: "medium",
    activity: "heritage",
    link: "#"
  },
  {
    id: 6,
    name: "Maldives",
    image: "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=600",
    budget: "high",
    duration: "long",
    activity: "beach",
    link: "#"
  }
];

// Render Destination Cards
const destinationList = document.getElementById("destinationList");
function renderDestinations(list) {
  destinationList.innerHTML = "";
  list.forEach(dest => {
    const card = document.createElement("div");
    card.classList.add("destination-card");
    card.innerHTML = `
      <img src="${dest.image}" alt="${dest.name}">
      <div class="destination-card-content">
        <h3>${dest.name}</h3>
        <a href="destination.html?id=${dest.id}">View Details</a>
      </div>
    `;
    destinationList.appendChild(card);
  });
}
renderDestinations(destinations);

// Filter Functionality
document.getElementById("applyFilters").addEventListener("click", () => {
  const budget = document.getElementById("budget").value;
  const duration = document.getElementById("duration").value;
  const activity = document.getElementById("activity").value;

  const filtered = destinations.filter(d =>
    (budget === "any" || d.budget === budget) &&
    (duration === "any" || d.duration === duration) &&
    (activity === "any" || d.activity === activity)
  );

  renderDestinations(filtered);
});
