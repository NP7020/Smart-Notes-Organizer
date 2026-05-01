const d = id => document.getElementById(id)
const noteForm = d('noteForm')
const noteTitle = d('noteTitle')
const noteCategory = d('noteCategory')
const noteContent = d('noteContent')
const clearBtn = d('clearBtn')
const filterCategory = d('filterCategory')
const notesGrid = d('notesGrid')
const notesCount = d('notesCount')
const noteSubmitButton = noteForm.querySelector('button[type="submit"]')

let notes = JSON.parse(localStorage.getItem('smartNotes') || '[]')
let editingNoteId = null

const saveNotes = () => localStorage.setItem('smartNotes', JSON.stringify(notes))

const formatDate = date => new Date(date).toLocaleDateString('en-US', {
  year: 'numeric',
  month: 'short',
  day: 'numeric'
})

const createNoteCard = note => `
  <div class="note-card" data-id="${note.id}">
    <div class="note-actions">
      <button class="edit-btn" onclick="editNote('${note.id}')">Edit</button>
      <button class="delete-btn" onclick="deleteNote('${note.id}')">Delete</button>
    </div>
    <h3 class="note-title">${note.title}</h3>
    <span class="note-category ${note.category}">${note.category}</span>
    <p class="note-content">${note.content}</p>
    <div class="note-date">${formatDate(note.date)}</div>
  </div>
`

function renderNotes() {
  const categoryFilter = filterCategory.value

  const filteredNotes = notes.filter(note => {
    const matchesCategory = !categoryFilter || note.category === categoryFilter
    return matchesCategory
  })

  notesGrid.innerHTML = filteredNotes.map(createNoteCard).join('')
  notesCount.textContent = `${filteredNotes.length} note${filteredNotes.length !== 1 ? 's' : ''}`
}

function addNote(e) {
  e.preventDefault()
  const title = noteTitle.value.trim()
  const content = noteContent.value.trim()
  const category = noteCategory.value

  if (!title || !content) return

  if (editingNoteId) {
    notes = notes.map(note => note.id === editingNoteId
      ? { ...note, title, content, category, date: new Date().toISOString() }
      : note
    )
    editingNoteId = null
    noteSubmitButton.textContent = 'Add Note'
  } else {
    const note = {
      id: Date.now().toString(),
      title,
      content,
      category,
      date: new Date().toISOString()
    }
    notes.unshift(note)
  }

  saveNotes()
  renderNotes()
  noteForm.reset()
}

function deleteNote(id) {
  notes = notes.filter(note => note.id !== id)
  saveNotes()
  renderNotes()
}

function editNote(id) {
  const note = notes.find(item => item.id === id)
  if (!note) return

  noteTitle.value = note.title
  noteCategory.value = note.category
  noteContent.value = note.content
  editingNoteId = id
  noteSubmitButton.textContent = 'Update Note'
  noteTitle.focus()
}

function clearForm() {
  editingNoteId = null
  noteSubmitButton.textContent = 'Add Note'
  noteForm.reset()
}

noteForm.addEventListener('submit', addNote)
clearBtn.addEventListener('click', clearForm)
filterCategory.addEventListener('change', renderNotes)

window.deleteNote = deleteNote
window.editNote = editNote

renderNotes()