// script.js

const titleElement = document.querySelector('[data-testid="test-todo-title"]');
const statusElement = document.querySelector('[data-testid="test-todo-status"]');
const timeRemainingElement = document.querySelector('[data-testid="test-todo-time-remaining"]');
const checkbox = document.querySelector('[data-testid="test-todo-complete-toggle"]');
const editBtn = document.querySelector('[data-testid="test-todo-edit-button"]');
const deleteBtn = document.querySelector('[data-testid="test-todo-delete-button"]');


const dueDateUTC = new Date(Date.UTC(2026, 3, 16, 17, 0, 0));

function getTimeRemainingText() {
    const now = new Date();
    const due = dueDateUTC;
    const diffMs = due - now;

    const diffSecs = Math.floor(diffMs / 1000);
    const diffMins = Math.floor(diffSecs / 60);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMs <= 0) {
        const overdueHours = Math.abs(diffHours);
        const overdueDays = Math.abs(diffDays);
        if (overdueDays > 0) {
            return `Overdue by ${overdueDays} day${overdueDays !== 1 ? 's' : ''}`;
        } else if (overdueHours > 0) {
            return `Overdue by ${overdueHours} hour${overdueHours !== 1 ? 's' : ''}`;
        } else {
            return `Overdue by ${Math.abs(diffMins)} minute${Math.abs(diffMins) !== 1 ? 's' : ''}`;
        }
    } else {
        if (diffDays >= 7) {
            return `Due in ${diffDays} days`;
        } else if (diffDays >= 2) {
            return `Due in ${diffDays} days`;
        } else if (diffDays === 1) {
            return `Due tomorrow`;
        } else if (diffHours >= 1) {
            return `Due in ${diffHours} hour${diffHours !== 1 ? 's' : ''}`;
        } else if (diffMins >= 1) {
            return `Due in ${diffMins} minute${diffMins !== 1 ? 's' : ''}`;
        } else {
            return `Due now!`;
        }
    }
}

function updateTimeRemaining() {
    if (timeRemainingElement) {
        timeRemainingElement.textContent = getTimeRemainingText();
    }
}

function handleCheckboxToggle() {
    if (checkbox.checked) {
        titleElement.classList.add('title-completed');
        statusElement.textContent = 'Done';
    } else {
        titleElement.classList.remove('title-completed');
        statusElement.textContent = 'Pending';
    }
}

function handleEdit() {
    alert('Edit clicked – you can implement full editing later.');
    console.log('Edit button clicked');
}

function handleDelete() {
    alert('Delete clicked – this is a demo action.');
    console.log('Delete button clicked');
}

function init() {
    updateTimeRemaining();
    setInterval(updateTimeRemaining, 30000);

    if (checkbox) {
        checkbox.addEventListener('change', handleCheckboxToggle);
    }
    if (editBtn) {
        editBtn.addEventListener('click', handleEdit);
    }
    if (deleteBtn) {
        deleteBtn.addEventListener('click', handleDelete);
    }

    if (checkbox && !checkbox.checked) {
        statusElement.textContent = 'Pending';
        titleElement.classList.remove('title-completed');
    }
}

document.addEventListener('DOMContentLoaded', init);