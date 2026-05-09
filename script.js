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
  "fine i guess",
  "could be worse",
  "you picked this life",
  "romance or whatever",
  "no backing out now",
  "take a coat probably",
  "this is now legally binding",
  "sounds expensive tbh",
  "at least it gets us out the house",
  "classic behaviour",
  "not my fault if this is rubbish",
  "go on then",
  "probably need snacks",
  "surprisingly wholesome",
  "this’ll do",
  "right then",
  "pack the emergency haribo",
  "someone is definitely getting annoyed in traffic",
  "bit cute actually",
  "alright calm down casanova"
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

const storageName = "dateThingDoneList";

let doneList = getDoneList();

function getDoneList() {
  const saved = localStorage.getItem(storageName);

  if (saved) {
    return JSON.parse(saved);
  }

  return [];
}

function saveDoneList() {
  localStorage.setItem(storageName, JSON.stringify(doneList));
}

function isDone(index) {
  return doneList.includes(index);
}

function tickDate(index) {
  if (isDone(index)) {
    doneList = doneList.filter((item) => item !== index);
  } else {
    doneList.push(index);
  }

  saveDoneList();
  showList();
}

function pickDate() {
  const notDone = [];

  for (let i = 0; i < dateIdeas.length; i++) {
    if (!isDone(i)) {
      notDone.push(i);
    }
  }

  let listToUse = notDone;

  if (listToUse.length === 0) {
    listToUse = dateIdeas.map((idea, index) => index);
  }

  const randomPosition = Math.floor(Math.random() * listToUse.length);
  const chosenIndex = listToUse[randomPosition];

  selectedIdea.textContent = dateIdeas[chosenIndex];

  const randomComment = Math.floor(Math.random() * comments.length);
  commentary.textContent = comments[randomComment];
}

function clearAll() {
  const sure = confirm("actually untick everything?");

  if (!sure) {
    commentary.textContent = "thought not";
    return;
  }

  doneList = [];
  saveDoneList();
  showList();

  selectedIdea.textContent = "everything is unticked now";
  commentary.textContent = "fresh start and that";
}

function showList() {
  ideasList.innerHTML = "";

  const search = searchInput.value.toLowerCase();
  const filter = filterSelect.value;

  let shown = 0;

  for (let i = 0; i < dateIdeas.length; i++) {
    const idea = dateIdeas[i];
    const done = isDone(i);

    if (!idea.toLowerCase().includes(search)) {
      continue;
    }

    if (filter === "done" && !done) {
      continue;
    }

    if (filter === "todo" && done) {
      continue;
    }

    shown++;

    const row = document.createElement("label");
    row.className = "idea";

    if (done) {
      row.classList.add("done");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = done;

    checkbox.addEventListener("change", function () {
      tickDate(i);
    });

    const text = document.createElement("span");
    text.innerHTML = `<span class="number">${i + 1}.</span> ${idea}`;

    row.appendChild(checkbox);
    row.appendChild(text);
    ideasList.appendChild(row);
  }

  if (shown === 0) {
    const noResults = document.createElement("div");
    noResults.className = "no-results";
    noResults.textContent = "nothing there mate";
    ideasList.appendChild(noResults);
  }

  doneCount.textContent = doneList.length;
  totalCount.textContent = dateIdeas.length;
}

pickButton.addEventListener("click", pickDate);
clearButton.addEventListener("click", clearAll);
searchInput.addEventListener("input", showList);
filterSelect.addEventListener("change", showList);

showList();