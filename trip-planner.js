document.getElementById("tripForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const destination = document.getElementById("destination").value;
  const budget = document.getElementById("budget").value;
  const duration = document.getElementById("duration").value;
  const interests = Array.from(
    document.getElementById("interests").selectedOptions
  ).map((opt) => opt.value);

  // Simple AI-style itinerary generator
  const itinerary = [];
  for (let i = 1; i <= duration; i++) {
    let plan = `Day ${i}: `;
    if (interests.includes("adventure"))
      plan += "Outdoor adventure activities. ";
    if (interests.includes("culture"))
      plan += "Explore cultural sites or museums. ";
    if (interests.includes("relaxation"))
      plan += "Relax at local spa or beach. ";
    if (interests.includes("food")) plan += "Try local cuisine. ";
    if (interests.includes("nature"))
      plan += "Visit natural attractions or parks. ";

    itinerary.push(plan.trim());
  }

  // Display itinerary in timeline view
  const itineraryList = document.getElementById("itineraryList");
  itineraryList.innerHTML = "";
  itinerary.forEach((day) => {
    const li = document.createElement("li");
    li.textContent = day;
    itineraryList.appendChild(li);
  });

  // Display map using Google Maps iframe
  const mapFrame = document.getElementById("mapFrame");
  const mapURL = `https://www.google.com/maps?q=${encodeURIComponent(
    destination
  )}&output=embed`;
  mapFrame.src = mapURL;

  // Scroll to timeline
  document.getElementById("timelineView").scrollIntoView({ behavior: "smooth" });
});
