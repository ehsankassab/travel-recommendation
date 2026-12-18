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

// true for "beach", "beaches", "Beach"... (singular or plural, 3+ letters allowed)
function matches(keyword, singular, plural) {
  return (
    keyword.includes(singular) ||
    (keyword.length >= 3 && (singular.startsWith(keyword) || plural.startsWith(keyword)))
  );
}

function showResults(items) {
  resultsBox.innerHTML = "";
  if (items.length === 0) {
    resultsBox.innerHTML = '<p class="no-results">No results found. Try "beach", "temple" or "country".</p>';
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
  if (matches(keyword, "beach", "beaches")) {
    results = results.concat(travelData.beaches);
  }
  if (matches(keyword, "temple", "temples")) {
    results = results.concat(travelData.temples);
  }
  if (matches(keyword, "country", "countries")) {
    results = results.concat(travelData.countries);
  }
  // also search by place name, e.g. "japan" or "brazil"
  if (keyword.length >= 3) {
    const all = [].concat(travelData.countries, travelData.beaches, travelData.temples);
    all.forEach((item) => {
      if (item.name.toLowerCase().includes(keyword) && !results.includes(item)) {
        results.push(item);
      }
    });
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
