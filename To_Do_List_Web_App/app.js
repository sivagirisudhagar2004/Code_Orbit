class TodoApp {
    constructor() {
        this.tasks = JSON.parse(localStorage.getItem('tasks')) || [];
        this.currentFilter = 'all';
        
        // DOM Elements
        this.form = document.getElementById('task-form');
        this.input = document.getElementById('task-input');
        this.list = document.getElementById('task-list');
        this.filterBtns = document.querySelectorAll('.filter-btn');

        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.addTask(e));
        this.list.addEventListener('click', (e) => this.handleListClick(e)); // Event Delegation
        
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => this.setFilter(e));
        });

        this.render();
    }

    // Advanced: Prevent XSS by escaping HTML
    escapeHTML(str) {
        const div = document.createElement('div');
        div.appendChild(document.createTextNode(str));
        return div.innerHTML;
    }

    saveTasks() {
        localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }

    addTask(e) {
        e.preventDefault();
        const text = this.input.value.trim();
        if (!text) return;

        const newTask = {
            id: crypto.randomUUID(), // Generates a unique ID
            text: text,
            completed: false
        };

        this.tasks.push(newTask);
        this.input.value = '';
        this.saveTasks();
        this.render();
    }

    handleListClick(e) {
        const itemId = e.target.closest('.task-item')?.dataset.id;
        if (!itemId) return;

        if (e.target.classList.contains('delete-btn')) {
            this.deleteTask(itemId);
        } else if (e.target.classList.contains('edit-btn')) {
            this.editTask(itemId);
        } else if (e.target.tagName === 'SPAN') {
            this.toggleTask(itemId);
        }
    }

    deleteTask(id) {
        this.tasks = this.tasks.filter(task => task.id !== id);
        this.saveTasks();
        this.render();
    }

    editTask(id) {
        const task = this.tasks.find(task => task.id === id);
        const newText = prompt('Edit task:', task.text);
        if (newText !== null && newText.trim() !== '') {
            task.text = newText.trim();
            this.saveTasks();
            this.render();
        }
    }

    toggleTask(id) {
        const task = this.tasks.find(task => task.id === id);
        task.completed = !task.completed;
        this.saveTasks();
        this.render();
    }

    setFilter(e) {
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        e.target.classList.add('active');
        this.currentFilter = e.target.dataset.filter;
        this.render();
    }

    render() {
        this.list.innerHTML = '';
        
        let filteredTasks = this.tasks;
        if (this.currentFilter === 'active') filteredTasks = this.tasks.filter(t => !t.completed);
        if (this.currentFilter === 'completed') filteredTasks = this.tasks.filter(t => t.completed);

        // Advanced: Use DocumentFragment for better performance
        const fragment = document.createDocumentFragment();

        filteredTasks.forEach(task => {
            const li = document.createElement('li');
            li.className = `task-item ${task.completed ? 'completed' : ''}`;
            li.dataset.id = task.id;
            
            li.innerHTML = `
                <span>${this.escapeHTML(task.text)}</span>
                <div class="actions">
                    <button class="edit-btn" title="Edit">✏️</button>
                    <button class="delete-btn" title="Delete">❌</button>
                </div>
            `;
            fragment.appendChild(li);
        });

        this.list.appendChild(fragment);
    }
}

// Initialize App
document.addEventListener('DOMContentLoaded', () => new TodoApp());