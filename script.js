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

const funnyComments = [
  "Romance has spoken. Unfortunately.",
  "Could be cute. Could be carnage.",
  "A bold choice from the relationship goblin.",
  "Pack snacks. Emotional and physical.",
  "This is either adorable or a logistical nightmare.",
  "Proper date behaviour. Very suspicious.",
  "Someone’s probably driving. Someone’s probably complaining.",
  "This has main-character energy and minor inconvenience energy.",
  "Bring money, patience, and maybe a hoodie.",
  "The vibes department has approved this one.",
  "A classic. Or at least it will be after you survive it.",
  "Off you pop, lovebirds.",
  "There is no escape. Only romance.",
  "This sounds like something you’ll either remember forever or never speak of again.",
  "Cheap? Maybe. Memorable? Unfortunately, yes.",
  "Relationship admin has selected today’s quest.",
  "Very wholesome. Slightly chaotic. Good stuff.",
  "Honestly, could be worse.",
  "A fine day to embarrass yourselves together.",
  "This is what happens when adults are left unsupervised."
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

const STORAGE_KEY = "harry-cooper-date-roulette-completed";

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

  const commentIndex = Math.floor(Math.random() * funnyComments.length);
  const chosenComment = funnyComments[commentIndex];

  selectedIdea.textContent = chosen.idea;
  commentary.textContent = chosenComment;

  selectedIdea.classList.remove("pop");
  void selectedIdea.offsetWidth;
  selectedIdea.classList.add("pop");
}

function clearTicks() {
  const confirmClear = confirm(
    "Clear all completed ticks? This will erase the sacred romantic paperwork."
  );

  if (!confirmClear) {
    commentary.textContent = "Cowardice detected. The ticks remain.";
    return;
  }

  completedIdeas = [];
  saveCompletedIdeas();
  renderIdeas();

  selectedIdea.textContent = "The evidence has been destroyed.";
  commentary.textContent = "Fresh start. Same questionable decision making.";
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
    noResults.textContent = "Nothing found. Even romance is confused.";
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