const { v4: uuidv4 } = require('uuid');

// In-memory storage (simulating a database)
let notes = [
    { id: uuidv4(), title: "Welcome Note", content: "This is your first note.", createdAt: new Date() }
];

// GET: Fetch all notes
exports.getAllNotes = (req, res) => {
    res.status(200).json({
        status: 'success',
        results: notes.length,
        data: { notes }
    });
};

// GET: Fetch a single note by ID
exports.getNote = (req, res, next) => {
    const note = notes.find(n => n.id === req.params.id);
    if (!note) {
        return res.status(404).json({ message: 'Note not found' });
    }
    res.status(200).json({ status: 'success', data: { note } });
};

// POST: Create a new note
exports.createNote = (req, res, next) => {
    const { title, content } = req.body;

    // Advanced: Input Validation
    if (!title || !content) {
        return res.status(400).json({ message: 'Please provide a title and content' });
    }

    const newNote = {
        id: uuidv4(),
        title,
        content,
        createdAt: new Date()
    };

    notes.push(newNote);
    res.status(201).json({ status: 'success', data: { note: newNote } });
};

// PUT: Update a note
exports.updateNote = (req, res, next) => {
    const noteIndex = notes.findIndex(n => n.id === req.params.id);
    
    if (noteIndex === -1) {
        return res.status(404).json({ message: 'Note not found' });
    }

    // Merge existing data with new data
    notes[noteIndex] = { ...notes[noteIndex], ...req.body, updatedAt: new Date() };
    
    res.status(200).json({ status: 'success', data: { note: notes[noteIndex] } });
};

// DELETE: Delete a note
exports.deleteNote = (req, res, next) => {
    const noteIndex = notes.findIndex(n => n.id === req.params.id);
    
    if (noteIndex === -1) {
        return res.status(404).json({ message: 'Note not found' });
    }

    notes.splice(noteIndex, 1);
    res.status(204).json({ status: 'success', data: null }); // 204 = No Content
};