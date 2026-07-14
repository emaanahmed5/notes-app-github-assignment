const noteText = document.getElementById("noteText");
const addNoteBtn = document.getElementById("addNoteBtn");
const notesList = document.getElementById("notesList");
const errorMsg = document.getElementById("errorMsg");

function renderNotes(notes) {
  notesList.innerHTML = "";
  notes.forEach((note) => {
    const card = document.createElement("div");
    card.className = "note-card";
    card.textContent = note;
    notesList.appendChild(card);
  });
}

function getNotes() {
  return [];
}

addNoteBtn.addEventListener("click", () => {
  const text = noteText.value.trim();

  if (text === "") {
    errorMsg.textContent = "Note cannot be empty.";
    return;
  }

  errorMsg.textContent = "";
  const notes = getNotes();
  notes.push(text);
  renderNotes(notes);
  noteText.value = "";
});