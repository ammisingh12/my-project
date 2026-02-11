// Simulated destination database (matches destinations.js IDs)
const destinationData = [
  {
    id: 1,
    name: "Bali, Indonesia",
    image: "https://images.pexels.com/photos/2233416/pexels-photo-2233416.jpeg?auto=compress&cs=tinysrgb&w=800",
    attractions: ["Uluwatu Temple", "Tanah Lot", "Tegallalang Rice Terrace"],
    restaurants: ["Locavore", "Merah Putih", "Mason Bali"],
    itinerary: [
      "Day 1: Arrive and relax at Kuta Beach.",
      "Day 2: Visit Uluwatu Temple and enjoy sunset dinner.",
      "Day 3: Explore Ubud rice terraces and waterfalls."
    ]
  },
  {
    id: 2,
    name: "Paris, France",
    image: "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=800",
    attractions: ["Eiffel Tower", "Louvre Museum", "Seine River Cruise"],
    restaurants: ["Le Meurice", "Epicure", "Bistro Paul Bert"],
    itinerary: [
      "Day 1: Eiffel Tower and Champs-Élysées.",
      "Day 2: Louvre and Seine cruise.",
      "Day 3: Montmartre and Sacré-Cœur."
    ]
  },
  {
    id: 3,
    name: "Manali, India",
    image: "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg?auto=compress&cs=tinysrgb&w=800",
    attractions: ["Solang Valley", "Hadimba Temple", "Rohtang Pass"],
    restaurants: ["Cafe 1947", "Johnson's Cafe", "The Lazy Dog"],
    itinerary: [
      "Day 1: Local sightseeing and Hadimba Temple.",
      "Day 2: Adventure at Solang Valley.",
      "Day 3: Day trip to Rohtang Pass."
    ]
  }
];

// Get destination ID from URL
const urlParams = new URLSearchParams(window.location.search);
const destinationId = parseInt(urlParams.get("id"));

// Find the destination
const destination = destinationData.find(d => d.id === destinationId);

// Populate page content
if (destination) {
  document.getElementById("destinationName").textContent = destination.name;
  document.getElementById("destinationImage").src = destination.image;

  // Attractions
  const attractionsList = document.getElementById("attractionsList");
  destination.attractions.forEach(a => {
    const li = document.createElement("li");
    li.textContent = a;
    attractionsList.appendChild(li);
  });

  // Restaurants
  const restaurantsList = document.getElementById("restaurantsList");
  destination.restaurants.forEach(r => {
    const li = document.createElement("li");
    li.textContent = r;
    restaurantsList.appendChild(li);
  });

  // Itinerary
  const itineraryDiv = document.getElementById("itinerary");
  destination.itinerary.forEach(day => {
    const p = document.createElement("p");
    p.textContent = day;
    itineraryDiv.appendChild(p);
  });
} else {
  document.body.innerHTML = "<h2 style='text-align:center;margin-top:2rem;'>Destination not found</h2>";
}
