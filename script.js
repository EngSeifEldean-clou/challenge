// TODO: write your JavaScript here (see TASK.md, Part 2).
// 1. Data (let / const)
// 2. Helper functions (they return a value)
// 3. Functions called from the buttons

let noteCount = 1;
const maxNoteLength = 60;
const seatLetters = "ABCDEF";


function ask(question) {
  let answer = prompt(question);
  if (answer === null) {
    answer = "";
  }
  return answer.trim();
}

function getInitials(fullName) {
  return fullName.charAt(0) + fullName.charAt(fullName.lastIndexOf(" ") + 1);
}

function getFrom(route) {
  return route.slice(0, route.indexOf("-"));
}

function getTo(route) {
  return route.substring(route.indexOf("-") + 1);
}


function editName() {
  let name = ask("Enter the passenger's full name (first and last):");
  if (name.indexOf(" ") === -1) {
    alert("Please enter your first AND last name.");
  } else {
    document.getElementById("pass-name").textContent = name;
    document.getElementById("avatar").textContent = getInitials(name);
    document.getElementById("greeting").textContent =
      "Hi, " + name.slice(0, name.indexOf(" ")) + "!";
  }
}

function setRoute() {
  let route = ask("Enter your route, like CAI-DXB:");
  route = route.replaceAll(" ", "").toUpperCase();

  let isValid = /^[A-Z]{3}-[A-Z]{3}$/.test(route);

  if (isValid === false) {
    alert("Use the format AAA-BBB, for example CAI-DXB.");
  } else {
    document.getElementById("pass-from").textContent = getFrom(route);
    document.getElementById("pass-to").textContent = getTo(route);
  }
}

function setSeat() {
  let seat = ask("Choose your seat, like 12A (letters A-F):");
  seat = seat.toUpperCase();
  let letter = seat.charAt(seat.length - 1);

  let hasNumberAndLetter = /^\d{1,2}[A-Z]$/.test(seat);

  if (hasNumberAndLetter === false) {
    alert("A seat looks like 7C or 12A.");
  } else if (seatLetters.includes(letter) === false) {
    alert("The seat letter must be A, B, C, D, E or F.");
  } else {
    document.getElementById("pass-seat").textContent = seat;
  }
}

function addNote() {
  let note = ask("Add a note for your trip:");
  if (note.length === 0) {
    alert("Your note is empty!");
  } else if (note.length > maxNoteLength) {
    alert("Too long! " + note.length + " / " + maxNoteLength + " characters.");
  } else {
    let item = document.createElement("li");
    item.className = "flex gap-3 bg-mist rounded-xl p-3";

    let icon = document.createElement("i");
    icon.className = "fa-solid fa-note-sticky text-sunrise mt-1";

    let text = document.createElement("span");
    text.textContent = note;

    item.appendChild(icon);
    item.appendChild(text);
    document.getElementById("notes").appendChild(item);

    noteCount = noteCount + 1;
    document.getElementById("note-count").textContent = noteCount;
  }
}
