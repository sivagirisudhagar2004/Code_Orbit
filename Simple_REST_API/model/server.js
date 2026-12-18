const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse JSON bodies
app.use(express.json());

// In-memory array for storage
let notes = [
    { id: 1, title: "First Note", content: "This is a test note." }
];

// 1. GET: View all notes
app.get('/notes', (req, res) => {
    res.json(notes);
});

// 2. POST: Add a new note
app.post('/notes', (req, res) => {
    const { title, content } = req.body;
    const newNote = {
        id: notes.length > 0 ? notes[notes.length - 1].id + 1 : 1,
        title: title,
        content: content
    };
    notes.push(newNote);
    res.status(201).json(newNote);
});

// 3. PUT: Update an existing note
app.put('/notes/:id', (req, res) => {
    const noteId = parseInt(req.params.id);
    const note = notes.find(n => n.id === noteId);
    
    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;
    res.json(note);
});
// 4. PACTH: Update an existing note
app.patch('/notes/:id', (req, res) => {
    const noteId = parseInt(req.params.id);
    const note = notes.find(n => n.id === noteId);
    
    if (!note) {
        return res.status(404).json({ message: "Note not found" });
    }

    note.title = req.body.title || note.title;
    note.content = req.body.content || note.content;
    res.json(note);
});
// 5. DELETE: Delete a note
app.delete('/notes/:id', (req, res) => {
    const noteId = parseInt(req.params.id);
    const noteIndex = notes.findIndex(n => n.id === noteId);

    if (noteIndex === -1) {
        return res.status(404).json({ message: "Note not found" });
    }

    const deletedNote = notes.splice(noteIndex, 1);
    res.json(deletedNote[0]);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});