// Sample travel inspiration images (could later be replaced with AI-generated ones)
const travelImages = [
  "https://images.pexels.com/photos/338515/pexels-photo-338515.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/674010/pexels-photo-674010.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1005417/pexels-photo-1005417.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/210205/pexels-photo-210205.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/457882/pexels-photo-457882.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/2341830/pexels-photo-2341830.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/466685/pexels-photo-466685.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/1796715/pexels-photo-1796715.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/2233416/pexels-photo-2233416.jpeg?auto=compress&cs=tinysrgb&w=600",
  "https://images.pexels.com/photos/3586966/pexels-photo-3586966.jpeg?auto=compress&cs=tinysrgb&w=600",
];

// Load images dynamically
const moodGallery = document.getElementById("moodGallery");

travelImages.forEach((src, index) => {
  const item = document.createElement("div");
  item.classList.add("mood-item");

  const img = document.createElement("img");
  img.src = src;
  img.alt = `Travel inspiration ${index + 1}`;

  const btn = document.createElement("button");
  btn.classList.add("save-btn");
  btn.innerHTML = `<i class="fa-solid fa-heart"></i> Save`;

  // Save button functionality
  btn.addEventListener("click", () => {
    btn.classList.toggle("saved");
    btn.innerHTML = btn.classList.contains("saved")
      ? `<i class="fa-solid fa-check"></i> Saved`
      : `<i class="fa-solid fa-heart"></i> Save`;

    // You can store saved trips in localStorage
    if (btn.classList.contains("saved")) {
      saveTrip(src);
    } else {
      removeTrip(src);
    }
  });

  item.appendChild(img);
  item.appendChild(btn);
  moodGallery.appendChild(item);
});

// Local Storage handling for saved trips
function saveTrip(imageUrl) {
  let savedTrips = JSON.parse(localStorage.getItem("savedTrips")) || [];
  if (!savedTrips.includes(imageUrl)) {
    savedTrips.push(imageUrl);
    localStorage.setItem("savedTrips", JSON.stringify(savedTrips));
  }
}

function removeTrip(imageUrl) {
  let savedTrips = JSON.parse(localStorage.getItem("savedTrips")) || [];
  savedTrips = savedTrips.filter((url) => url !== imageUrl);
  localStorage.setItem("savedTrips", JSON.stringify(savedTrips));
}
