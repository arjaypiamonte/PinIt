// Load notes from LocalStorage when page loads
let notes = [];

function loadNotes() {
    const savedNotes = localStorage.getItem('pinitNotes');
    if (savedNotes) {
        notes = JSON.parse(savedNotes);
    }
    displayNotes();
}

// Save notes to LocalStorage
function saveNotes() {
    localStorage.setItem('pinitNotes', JSON.stringify(notes));
}

// Display all notes on dashboard
function displayNotes() {
    const container = document.getElementById('notesContainer');
    
    if (notes.length === 0) {
        container.innerHTML = '<div class="empty-message">📭 No notes yet. Pin one above!</div>';
        return;
    }
    
    container.innerHTML = '';
    
    notes.forEach((note, index) => {
        const noteElement = document.createElement('div');
        noteElement.className = `note ${note.completed ? 'completed' : ''}`;
        
        noteElement.innerHTML = `
            <div class="note-title">${escapeHtml(note.title)}</div>
            <div class="note-desc">${escapeHtml(note.description)}</div>
            <div class="note-actions">
                <button class="complete-btn" data-index="${index}" title="Mark complete">✅</button>
                <button class="edit-btn" data-index="${index}" title="Edit">✏️</button>
                <button class="delete-btn" data-index="${index}" title="Delete">🗑️</button>
            </div>
        `;
        
        container.appendChild(noteElement);
    });
    
    // Add event listeners to buttons
    document.querySelectorAll('.complete-btn').forEach(btn => {
        btn.addEventListener('click', () => toggleComplete(btn.dataset.index));
    });
    
    document.querySelectorAll('.edit-btn').forEach(btn => {
        btn.addEventListener('click', () => editNote(btn.dataset.index));
    });
    
    document.querySelectorAll('.delete-btn').forEach(btn => {
        btn.addEventListener('click', () => deleteNote(btn.dataset.index));
    });
}

// Helper to prevent HTML injection
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Add new note
function addNote() {
    const titleInput = document.getElementById('noteTitle');
    const descInput = document.getElementById('noteDesc');
    
    const title = titleInput.value.trim();
    const description = descInput.value.trim();
    
    if (!title && !description) {
        alert('Please enter a title or description for your note!');
        return;
    }
    
    const newNote = {
        title: title || 'Untitled',
        description: description,
        completed: false
    };
    
    notes.unshift(newNote); // Add to beginning
    saveNotes();
    displayNotes();
    
    // Clear inputs
    titleInput.value = '';
    descInput.value = '';
}

// Toggle complete status
function toggleComplete(index) {
    notes[index].completed = !notes[index].completed;
    saveNotes();
    displayNotes();
}

// Edit note
function editNote(index) {
    const note = notes[index];
    
    const newTitle = prompt('Edit title:', note.title);
    if (newTitle !== null) {
        note.title = newTitle.trim() || 'Untitled';
    }
    
    const newDesc = prompt('Edit description:', note.description);
    if (newDesc !== null) {
        note.description = newDesc;
    }
    
    saveNotes();
    displayNotes();
}

// Delete note
function deleteNote(index) {
    if (confirm('Delete this note?')) {
        notes.splice(index, 1);
        saveNotes();
        displayNotes();
    }
}

// Event listener for add button
document.getElementById('addBtn').addEventListener('click', addNote);

// Allow Enter key to add note (but not in textarea)
document.getElementById('noteTitle').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addNote();
    }
});

// Load notes when page opens
loadNotes();