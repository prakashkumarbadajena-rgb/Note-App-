const API_URL = "https://jsonplaceholder.typicode.com/posts";

let allNotes = [];

// Fetch Notes
async function fetchNotes() {

  try {

    const response = await fetch(API_URL);

    const data = await response.json();

    // Store Data
    allNotes = data.slice(0, 12);

    renderNotes(allNotes);

  } catch (error) {

    console.log(error);

  }
}

// Render Notes
function renderNotes(notes) {

  const container =
    document.getElementById("notesContainer");

  container.innerHTML = "";

  notes.forEach(note => {

    container.innerHTML += `

      <div class="glass note-card">

        <h2 class="text-2xl font-bold text-white">
          ${note.title}
        </h2>

        <p class="text-white/80 mt-4">
          ${note.body}
        </p>

        <button
          class="delete-btn"
          onclick="deleteNote(${note.id})"
        >
          Delete
        </button>

      </div>

    `;
  });
}

// Add Note
async function addNote() {

  const title =
    document.getElementById("title").value;

  const content =
    document.getElementById("content").value;

  if(title === "" || content === ""){

    alert("Please fill all fields");

    return;
  }

  const newNote = {

    title: title,

    body: content,

    userId: 1
  };

  try {

    const response = await fetch(API_URL, {

      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify(newNote)
    });

    const data = await response.json();

    // Add New Note UI
    allNotes.unshift(data);

    renderNotes(allNotes);

    // Clear Inputs
    document.getElementById("title").value = "";

    document.getElementById("content").value = "";

  } catch (error) {

    console.log(error);

  }
}

// Delete Note
async function deleteNote(id) {

  try {

    await fetch(`${API_URL}/${id}`, {

      method: "DELETE"
    });

    allNotes = allNotes.filter(
      note => note.id !== id
    );

    renderNotes(allNotes);

  } catch (error) {

    console.log(error);

  }
}

// Search Notes
document
  .getElementById("search")
  .addEventListener("input", (e) => {

    const value =
      e.target.value.toLowerCase();

    const filteredNotes =
      allNotes.filter(note =>

        note.title
          .toLowerCase()
          .includes(value)

        ||

        note.body
          .toLowerCase()
          .includes(value)
      );

    renderNotes(filteredNotes);

  });

// Initial Fetch
fetchNotes();