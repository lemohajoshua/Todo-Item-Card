const titleElement = document.querySelector('[data-testid="test-todo-title"]');
const descriptionPreview = document.querySelector('[data-testid="test-todo-description"]');
const collapsibleContainer = document.querySelector('[data-testid="test-todo-collapsible-section"]');
const expandToggle = document.querySelector('[data-testid="test-todo-expand-toggle"]');
const dueDateElem = document.querySelector('[data-testid="test-todo-due-date"]');
const timeRemainingElement = document.querySelector('[data-testid="test-todo-time-remaining"]');
const overdueIndicator = document.querySelector('[data-testid="test-todo-overdue-indicator"]');
const statusBadge = document.querySelector('[data-testid="test-todo-status"]');
const statusControl = document.querySelector('[data-testid="test-todo-status-control"]');
const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const priorityBadge = document.querySelector('[data-testid="test-todo-priority"]');
const priorityDot = document.querySelector('.priority-dot');
const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
const deleteBtn = document.querySelector('[data-testid="test-todo-delete-button"]');


const editForm = document.querySelector('[data-testid="test-todo-edit-form"]');
const editTitle = document.querySelector('[data-testid="test-todo-edit-title-input"]');
const editDescription = document.querySelector('[data-testid="test-todo-edit-description-input"]');
const editPriority = document.querySelector('[data-testid="test-todo-edit-priority-select"]');
const editDueDate = document.querySelector('[data-testid="test-todo-edit-due-date-input"]');
const saveBtn = document.querySelector('[data-testid="test-todo-save-button"]');
const cancelBtn = document.querySelector('[data-testid="test-todo-cancel-button"]');


let todoData = {
    title: 'Joshua Todo Card',
    description: 'A fully accessible todo item card with time remaining update.\n\nThis todo item card is my stage 1a task, it helps you check activities on scheduled date and time',
    priority: 'High',
    dueDate: new Date(Date.UTC(2026, 3, 17, 17, 0, 0)),
    status: 'Pending',
};
let previousTodoData = null;
let isEditMode = false;
let updateInterval = null;


function formatDueDate(date) {
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}

function getTimeRemainingText(now, due, status) {
    if (status === 'Done') return 'Completed';
    const diffMs = due - now;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMs <= 0) {
        const overdueMins = Math.abs(diffMins);
        const overdueHours = Math.floor(overdueMins / 60);
        const overdueDays = Math.floor(overdueHours / 24);
        if (overdueDays > 0) return `Overdue by ${overdueDays} day${overdueDays !== 1 ? 's' : ''}`;
        if (overdueHours > 0) return `Overdue by ${overdueHours} hour${overdueHours !== 1 ? 's' : ''}`;
        return `Overdue by ${overdueMins} minute${overdueMins !== 1 ? 's' : ''}`;
    } else {
        if (diffDays >= 2) return `Due in ${diffDays} days`;
        if (diffDays === 1) return 'Due tomorrow';
        if (diffHours >= 1) return `Due in ${diffHours} hour${diffHours !== 1 ? 's' : ''}`;
        if (diffMins >= 1) return `Due in ${diffMins} minute${diffMins !== 1 ? 's' : ''}`;
        return 'Due now!';
    }
}

function updateTimeRemaining() {
    if (!timeRemainingElement) return;
    const now = new Date();
    const due = todoData.dueDate;
    const status = todoData.status;
    const text = getTimeRemainingText(now, due, status);
    timeRemainingElement.textContent = text;


    const isOverdue = (due < now) && status !== 'Done';
    if (overdueIndicator) {
        overdueIndicator.hidden = !isOverdue;
        if (isOverdue) {
            overdueIndicator.textContent = 'Overdue';
        } else {
            overdueIndicator.textContent = '';
        }
    }
}


function updateDescriptionView() {
    const fullText = todoData.description;
    const previewLimit = 100;

    if (fullText.length > previewLimit) {
        descriptionPreview.textContent = fullText.substring(0, previewLimit) + '…';
        collapsibleContainer.innerHTML = `<p>${fullText.replace(/\n/g, '<br>')}</p>`;
        expandToggle.hidden = false;
        if (expandToggle.getAttribute('aria-expanded') !== 'true') {
            collapsibleContainer.hidden = true;
            expandToggle.setAttribute('aria-expanded', 'false');
            expandToggle.textContent = 'Show more';
        }
    } else {
        descriptionPreview.textContent = fullText;
        expandToggle.hidden = true;
        collapsibleContainer.hidden = true;
    }
}


function updatePriorityView() {
    const priority = todoData.priority;
    priorityDot.className = `priority-dot ${priority.toLowerCase()}`;
    priorityBadge.textContent = priority;
}


function updateView() {
    titleElement.textContent = todoData.title;
    if (todoData.status === 'Done') {
        titleElement.classList.add('title-completed');
        checkbox.checked = true;
        statusBadge.textContent = 'Done';
        statusControl.value = 'Done';
    } else {
        titleElement.classList.remove('title-completed');
        checkbox.checked = false;
        statusBadge.textContent = todoData.status;
        statusControl.value = todoData.status;
    }

    updateDescriptionView();
    updatePriorityView();

    dueDateElem.textContent = `Due ${formatDueDate(todoData.dueDate)}`;
    dueDateElem.setAttribute('datetime', todoData.dueDate.toISOString());

    statusControl.value = todoData.status;
    updateTimeRemaining();

    const card = document.querySelector('.todo-card');
    if (todoData.status === 'Done') {
        card.style.opacity = '0.8';
        card.style.backgroundColor = '#f9f9f9';
    } else {
        card.style.opacity = '1';
        card.style.backgroundColor = 'white';
    }
}

function enterEditMode() {
    if (isEditMode) return;
    previousTodoData = { ...todoData };
    editTitle.value = todoData.title;
    editDescription.value = todoData.description;
    editPriority.value = todoData.priority;
    const localDue = new Date(todoData.dueDate);
    const year = localDue.getFullYear();
    const month = String(localDue.getMonth() + 1).padStart(2, '0');
    const day = String(localDue.getDate()).padStart(2, '0');
    const hours = String(localDue.getHours()).padStart(2, '0');
    const minutes = String(localDue.getMinutes()).padStart(2, '0');
    editDueDate.value = `${year}-${month}-${day}T${hours}:${minutes}`;

    isEditMode = true;
    document.body.classList.add('edit-active');
    editTitle.focus();
}

function exitEditMode() {
    isEditMode = false;
    document.body.classList.remove('edit-active');
    editBtn.focus();
}

function saveEdit() {
    const newTitle = editTitle.value.trim();
    if (!newTitle) {
        alert('Title cannot be empty');
        return;
    }
    const newDesc = editDescription.value.trim();
    const newPriority = editPriority.value;
    let newDueDate = new Date(editDueDate.value);
    if (isNaN(newDueDate.getTime())) {
        newDueDate = todoData.dueDate;
    }

    todoData.title = newTitle;
    todoData.description = newDesc;
    todoData.priority = newPriority;
    todoData.dueDate = newDueDate;

    exitEditMode();
    updateView();
    restartTimeUpdates();
}

function cancelEdit() {
    if (previousTodoData) {
        todoData = { ...previousTodoData };
        previousTodoData = null;
    }
    exitEditMode();
    updateView();
}


function handleStatusChange(e) {
    todoData.status = e.target.value;
    updateView();
}

function handleCheckboxToggle() {
    todoData.status = checkbox.checked ? 'Done' : 'Pending';
    updateView();
}

function toggleExpand() {
    const isExpanded = expandToggle.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
        collapsibleContainer.hidden = true;
        expandToggle.setAttribute('aria-expanded', 'false');
        expandToggle.textContent = 'Show more';
    } else {
        collapsibleContainer.hidden = false;
        expandToggle.setAttribute('aria-expanded', 'true');
        expandToggle.textContent = 'Show less';
    }
}

function handleDelete() {
    alert('Delete clicked');
}

function restartTimeUpdates() {
    if (updateInterval) clearInterval(updateInterval);
    updateTimeRemaining();
    updateInterval = setInterval(() => {
        if (todoData.status !== 'Done') {
            updateTimeRemaining();
        } else {
            timeRemainingElement.textContent = 'Completed';
        }
    }, 30000);
}

function init() {
    updateView();
    restartTimeUpdates();

    editBtn.addEventListener('click', enterEditMode);
    deleteBtn.addEventListener('click', handleDelete);
    saveBtn.addEventListener('click', saveEdit);
    cancelBtn.addEventListener('click', cancelEdit);
    checkbox.addEventListener('change', handleCheckboxToggle);
    statusControl.addEventListener('change', handleStatusChange);
    expandToggle.addEventListener('click', toggleExpand);
}

document.addEventListener('DOMContentLoaded', init);