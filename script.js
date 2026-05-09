const dateIdeas = [
  "Walk around the Albert Dock cluelessely",
  "Go for coffee and cake",
  "Visit the Museum of Liverpool",
  "Have a picnic! National Trust?",
  "Take the Mersey Ferry",
  "Go bowling!",
  "Arcade games at the place we saw on a night out that one time",
  "Try Junkyard Golf Club",
  "Go to the Everyman Cinema",
  "Liverpool 1 shopping",
  "Trafford centre shopping",
  "Snow Centre",
  "Diddly Squat Farm trip",
  "The Moss Farm and lambies trip",
  "Picnic at the farm",
  "Go charity-shop hunting",
  "Get dessert!",
  "Try a food market date",
  "Go for cocktails at the Baltic Triangle",
  "Baltic market trip?",
  "Do mini golf",
  "Go axe throwing",
  "Try an escape room",
  "Go to a comedy night",
  "Visit the World Museum",
  "Go to the Liverpool Central Library reading room",
  "Have a bookshop date",
  "Go ice skating",
  "Possible souwy trip?",
  "Bike ride around Liverpool!",
  "Pick eachothers outfits and go out.",
  "Go to a pub quiz",
  "Cook a meal together",
  "Harry cooks a meal for Cooper",
  "Cooper cooks a meal for Harry",
  "Take a train to a random stop then just explore",
  "Make a scrapbook or photo album of all the dates you’ve done",
  "National Trust Date!",
  "Drive around north Wales with a pub break?",
  "Fuck off and go to IKEA?",
  "Late night Mcdonalds drive with music",
  "Car Booty!",
  "£10 Charity shop challenge",
  "Cocktail at home night",
  "Awesome Walls",
  "Climbing Hanger",
  "Royal Court!",
  "Go karting",
  "Delamere forest",
  "Chester zoo",
  "Knowesley safari park",
  "Horse riding"
];

const comments = [
  "Sorted.",
  "That'll do.",
  "Could be worse.",
  "Not a bad one.",
  "Sounds alright.",
  "Go on then.",
  "This one.",
  "Looks like that's the plan.",
  "No backing out now.",
  "Probably need to book it.",
  "Check if it's open first.",
  "Take a coat.",
  "Might be decent.",
  "This could actually be nice.",
  "Simple enough.",
  "Good choice.",
  "There we go.",
  "That saves deciding.",
  "Easy.",
  "Done."
];

const selectedIdea = document.getElementById("selectedIdea");
const commentary = document.getElementById("commentary");
const pickButton = document.getElementById("pickButton");
const clearButton = document.getElementById("clearButton");
const ideasList = document.getElementById("ideasList");
const searchInput = document.getElementById("searchInput");
const filterSelect = document.getElementById("filterSelect");
const doneCount = document.getElementById("doneCount");
const totalCount = document.getElementById("totalCount");

const STORAGE_KEY = "harry-cooper-date-picker-completed";

let completedIdeas = loadCompletedIdeas();

function loadCompletedIdeas() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    return [];
  }

  try {
    return JSON.parse(saved);
  } catch (error) {
    console.error("Could not load saved date ideas:", error);
    return [];
  }
}

function saveCompletedIdeas() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(completedIdeas));
}

function isCompleted(index) {
  return completedIdeas.includes(index);
}

function toggleCompleted(index) {
  if (isCompleted(index)) {
    completedIdeas = completedIdeas.filter((savedIndex) => savedIndex !== index);
  } else {
    completedIdeas.push(index);
  }

  saveCompletedIdeas();
  renderIdeas();
}

function pickRandomIdea() {
  const unfinishedIdeas = dateIdeas
    .map((idea, index) => ({ idea, index }))
    .filter((item) => !isCompleted(item.index));

  const ideasToPickFrom = unfinishedIdeas.length > 0
    ? unfinishedIdeas
    : dateIdeas.map((idea, index) => ({ idea, index }));

  const randomIndex = Math.floor(Math.random() * ideasToPickFrom.length);
  const chosen = ideasToPickFrom[randomIndex];

  const commentIndex = Math.floor(Math.random() * comments.length);
  const chosenComment = comments[commentIndex];

  selectedIdea.textContent = chosen.idea;
  commentary.textContent = chosenComment;

  selectedIdea.classList.remove("pop");
  void selectedIdea.offsetWidth;
  selectedIdea.classList.add("pop");
}

function clearTicks() {
  const confirmClear = confirm("Clear all completed ticks?");

  if (!confirmClear) {
    commentary.textContent = "Left them as they were.";
    return;
  }

  completedIdeas = [];
  saveCompletedIdeas();
  renderIdeas();

  selectedIdea.textContent = "Ticks cleared.";
  commentary.textContent = "Start again.";
}

function getFilteredIdeas() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  const filter = filterSelect.value;

  return dateIdeas
    .map((idea, index) => ({ idea, index }))
    .filter((item) => {
      const matchesSearch = item.idea.toLowerCase().includes(searchTerm);
      const completed = isCompleted(item.index);

      if (filter === "done") {
        return matchesSearch && completed;
      }

      if (filter === "todo") {
        return matchesSearch && !completed;
      }

      return matchesSearch;
    });
}

function renderIdeas() {
  ideasList.innerHTML = "";

  const filteredIdeas = getFilteredIdeas();

  if (filteredIdeas.length === 0) {
    const noResults = document.createElement("div");
    noResults.className = "no-results";
    noResults.textContent = "Nothing found.";
    ideasList.appendChild(noResults);
  }

  filteredIdeas.forEach((item) => {
    const wrapper = document.createElement("label");
    wrapper.className = "idea-item";

    if (isCompleted(item.index)) {
      wrapper.classList.add("done");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isCompleted(item.index);

    checkbox.addEventListener("change", () => {
      toggleCompleted(item.index);
    });

    const text = document.createElement("span");
    text.className = "idea-text";

    const number = document.createElement("span");
    number.className = "idea-number";
    number.textContent = `${item.index + 1}.`;

    text.appendChild(number);
    text.appendChild(document.createTextNode(` ${item.idea}`));

    wrapper.appendChild(checkbox);
    wrapper.appendChild(text);

    ideasList.appendChild(wrapper);
  });

  updateStats();
}

function updateStats() {
  doneCount.textContent = completedIdeas.length;
  totalCount.textContent = dateIdeas.length;
}

pickButton.addEventListener("click", pickRandomIdea);
clearButton.addEventListener("click", clearTicks);
searchInput.addEventListener("input", renderIdeas);
filterSelect.addEventListener("change", renderIdeas);

renderIdeas();