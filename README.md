# Code_Orbit


Here is a professional, well-structured README.md file for your repository.

You can copy and paste this directly into a file named README.md at the root of your project folder. It explains the project, highlights the advanced features you implemented, and provides clear instructions on how to run everything.

---

```markdown
# Internship Assessment: Advanced Web Development Tasks

This repository contains the completed code for the web development internship assessment. To demonstrate a strong understanding of core web technologies, I have completed all three tasks (exceeding the minimum requirement of two) and elevated the implementations using advanced concepts, modern design patterns, and best practices.

## 📂 Project Structure
```text
├── task-1-portfolio/       # Static portfolio website
│   ├── index.html
│   ├── style.css
│   └── script.js
├── task-2-todo-app/        # Vanilla JS To-Do Application
│   ├── index.html
│   ├── style.css
│   └── app.js
├── task-3-rest-api/        # Node.js & Express REST API
│   ├── controllers/
│   │   └── notesController.js
│   ├── routes/
│   │   └── notesRoutes.js
│   ├── server.js
│   └── package.json
└── README.md
```

---

🚀 Task 1: Personal Portfolio Website

A highly responsive, modern portfolio website built entirely with Vanilla HTML, CSS, and JavaScript (No frameworks used, as requested).

✨ Advanced Features

· Glassmorphism & Dark Mode: A modern, frosted-glass UI aesthetic with a custom dark theme.
· Animated Background: Hardware-accelerated CSS keyframes creating floating gradient "blobs" with a subtle tech-grid overlay.
· Mouse Parallax: JavaScript mouse-tracking shifts the background in real-time for a 3D depth effect.
· Intersection Observer API: Scroll-reveal animations trigger smoothly as the user scrolls down the page.
· Responsive Grid: Uses grid-template-columns: repeat(auto-fit, minmax(...)) for flawless mobile-to-desktop scaling.

🛠️ How to Run

Simply double-click index.html to open it in your browser, or use a local development server (e.g., VS Code Live Server).

---

📝 Task 2: Advanced To-Do List Web App

A fully functional task manager that goes beyond basic requirements by utilizing modern JavaScript paradigms.

✨ Advanced Features

· Object-Oriented Programming (OOP): The entire application logic is encapsulated within a JavaScript class, keeping the global scope clean.
· State Management & Persistence: Uses localStorage to ensure tasks persist across browser reloads.
· Security (XSS Prevention): Implements HTML escaping to prevent malicious scripts from being injected via the task input.
· Event Delegation: Attaches a single event listener to the parent <ul> rather than individual buttons, drastically improving performance.
· UUID Generation: Uses crypto.randomUUID() to generate unique IDs for every task to prevent state conflicts.
· Filtering: Users can filter tasks by "All", "Active", and "Completed".

🛠️ How to Run

Open the index.html file located inside the task-2-todo-app folder in any modern web browser.

---

⚙️ Task 3: Advanced REST API with Node.js

A clean, scalable, and production-ready REST API for managing notes.

✨ Advanced Features

· MVC Architecture: Separated routing (routes/) and business logic (controllers/) for maintainability.
· Global Error Handling: A custom middleware catches errors and returns standardized JSON responses, preventing server crashes.
· Proper HTTP Status Codes: Returns precise codes (e.g., 200 OK, 201 Created, 204 No Content, 400 Bad Request, 404 Not Found).
· Data Validation: Validates incoming request bodies before processing.
· Unique Identifiers: Integrates the uuid package for secure ID generation.

🛠️ How to Run

1. Navigate to the API folder:
   ```bash
   cd task-3-rest-api
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node server.js
   ```
   The server will run on http://localhost:3000.

📡 API Endpoints

Method Endpoint Description
GET /api/notes Fetch all notes
GET /api/notes/:id Fetch a single note by ID
POST /api/notes Create a new note
PUT /api/notes/:id Update an existing note
DELETE /api/notes/:id Delete a note

Example POST Request Body:

```json
{
  "title": "My First Note",
  "content": "This is the content of my note."
}
```

---

💻 Technologies Used

· Frontend: HTML5, CSS3 (Flexbox, Grid, Variables, Animations), Vanilla JavaScript (ES6+).
· Backend: Node.js, Express.js.
· Tools: Git, Postman (for API testing).

👤 Author

Your Name

· LinkedIn: [Your LinkedIn Profile]
· GitHub: [Your GitHub Profile]
· Email: your.email@example.com

```

### 💡 Tips for your submission:
1. **Test Task 3:** Before submitting, open Postman and make a few `GET` and `POST` requests to ensure everything works properly.
2. **Git Commit:** If you are uploading this to GitHub, make sure to add a `.gitignore` file in the `task-3-rest-api` folder and include `node_modules/` in it. Do **not** upload the `node_modules` folder to GitHub.
3. **Screenshots:** You can add a `screenshots` folder to your project and embed images of your UI into the README using `![Alt text](path/to/image.png)`. Evaluators love seeing previews!cd 