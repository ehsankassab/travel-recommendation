let travelData = null;

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const clearBtn = document.getElementById("clearBtn");
const resultsBox = document.getElementById("results");

fetch("travel_recommendation_api.json")
  .then((response) => response.json())
  .then((data) => {
    travelData = data;
  })
  .catch((error) => console.error("Error loading data:", error));

function matches(keyword, word) {
  // true for "beach", "beaches", "Beach", "bea" (3+ letters) ...
  return keyword.includes(word) || (keyword.length >= 3 && (word + "es").startsWith(keyword));
}

function showResults(items) {
  resultsBox.innerHTML = "";
  if (items.length === 0) {
    resultsBox.innerHTML = '<p class="no-results">No results found. Try "beach".</p>';
    return;
  }
  items.forEach((item) => {
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML =
      '<img src="' + item.imageUrl + '" alt="' + item.name + '">' +
      '<div class="result-info"><h3>' + item.name + "</h3><p>" + item.description + "</p></div>";
    resultsBox.appendChild(card);
  });
}

function searchDestinations() {
  const keyword = searchInput.value.trim().toLowerCase();
  if (!keyword || !travelData) {
    resultsBox.innerHTML = "";
    return;
  }
  let results = [];
  if (matches(keyword, "beach")) {
    results = results.concat(travelData.beaches);
  }
  showResults(results);
}

function clearResults() {
  searchInput.value = "";
  resultsBox.innerHTML = "";
}

if (searchBtn && clearBtn && resultsBox) {
  searchBtn.addEventListener("click", searchDestinations);
  clearBtn.addEventListener("click", clearResults);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") searchDestinations();
  });
}
