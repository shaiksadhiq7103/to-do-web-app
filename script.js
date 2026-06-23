// Grab DOM handles
const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const taskDatetime = document.getElementById('task-datetime');
const taskList = document.getElementById('task-list');

// Primary submission listener logic
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const text = taskInput.value.trim();
    const datetimeValue = taskDatetime.value;

    if (!text || !datetimeValue) return;

    createTaskElement(text, datetimeValue);

    // Form clear actions
    todoForm.reset();
});

// Primary construction routine for individual DOM list nodes
function createTaskElement(text, datetime) {
    const li = document.createElement('li');
    li.className = 'task-item';

    // Format the date string cleanly for rendering
    const formattedDate = new Date(datetime).toLocaleString([], {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });

    // Populate inside node wrapper manually
    li.innerHTML = `
        <div class="task-left">
            <div class="checkbox" title="Toggle Completion Status"></div>
            <div class="task-details">
                <span class="task-text" spellcheck="false">${text}</span>
                <span class="task-date">⏰ ${formattedDate}</span>
            </div>
        </div>
        <div class="task-actions">
            <button class="action-btn edit-btn">Edit</button>
            <button class="action-btn delete-btn">Delete</button>
        </div>
    `;

    // Map localized Event Interceptors inside closures
    const checkbox = li.querySelector('.checkbox');
    const taskText = li.querySelector('.task-text');
    const editBtn = li.querySelector('.edit-btn');
    const deleteBtn = li.querySelector('.delete-btn');

    // 1. Completion logic pipeline 
    checkbox.addEventListener('click', () => {
        li.classList.toggle('completed');
    });

    // 2. Editing inline logic block toggle
    editBtn.addEventListener('click', () => {
        const isEditing = taskText.getAttribute('contenteditable') === 'true';

        if (!isEditing) {
            // Enter editing mode
            taskText.setAttribute('contenteditable', 'true');
            taskText.focus();
            editBtn.textContent = 'Save';
            editBtn.style.backgroundColor = '#10ac84'; // Shifting color to save-green
        } else {
            // Exit editing mode and commit mutations
            taskText.setAttribute('contenteditable', 'false');
            editBtn.textContent = 'Edit';
            editBtn.style.backgroundColor = '#3e3e46';
            
            // Clean up text fallback context case-check
            if (taskText.textContent.trim() === '') {
                taskText.textContent = "Untitled Task";
            }
        }
    });

    // Handle blur context edge-case (user clicks outside while editing text)
    taskText.addEventListener('blur', () => {
        taskText.setAttribute('contenteditable', 'false');
        editBtn.textContent = 'Edit';
        editBtn.style.backgroundColor = '#3e3e46';
        if (taskText.textContent.trim() === '') {
            taskText.textContent = "Untitled Task";
        }
    });

    // 3. Destructuring node item elimination rule 
    deleteBtn.addEventListener('click', () => {
        li.style.transform = 'translateX(20px)';
        li.style.opacity = '0';
        setTimeout(() => {
            li.remove();
        }, 200);
    });

    // Prepend to display newly added list objects at top
    taskList.prepend(li);
}