/* ===========================================================
   Andy Santana — Portfolio
   script.js  |  Final Project
   Introductory JavaScript for the to-do list page and the
   contact form. Each block first checks that its elements
   exist, so this one file can safely load on any page.
   =========================================================== */

/* ---------- Interactive To-Do List (todo.html) ---------- */

const todoForm = document.querySelector("#todo-form");

if (todoForm) {
    const todoInput = document.querySelector("#todo-input");
    const todoList = document.querySelector("#todo-list");
    const todoCount = document.querySelector("#todo-count");
    const clearButton = document.querySelector("#clear-completed");

    // Update the "X of Y tasks completed" line
    function updateCount() {
        const total = todoList.querySelectorAll("li").length;
        const done = todoList.querySelectorAll("li.completed").length;
        if (total === 0) {
            todoCount.textContent = "No tasks yet — add your first one above.";
        } else {
            todoCount.textContent = done + " of " + total + " tasks completed.";
        }
    }

    // Add a new task when the form is submitted
    todoForm.addEventListener("submit", function (event) {
        event.preventDefault(); // stop the page from reloading

        const taskText = todoInput.value.trim();
        if (taskText === "") {
            return; // ignore empty input
        }

        // Build the list item: checkbox + text + remove button
        const item = document.createElement("li");

        const label = document.createElement("label");
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";

        const text = document.createElement("span");
        text.textContent = taskText;

        label.appendChild(checkbox);
        label.appendChild(text);

        const removeButton = document.createElement("button");
        removeButton.type = "button";
        removeButton.className = "todo-remove";
        removeButton.textContent = "Remove";

        item.appendChild(label);
        item.appendChild(removeButton);
        todoList.appendChild(item);

        // Checking the box marks the task as completed
        checkbox.addEventListener("change", function () {
            item.classList.toggle("completed", checkbox.checked);
            updateCount();
        });

        // The remove button deletes the task
        removeButton.addEventListener("click", function () {
            item.remove();
            updateCount();
        });

        todoInput.value = "";
        todoInput.focus();
        updateCount();
    });

    // Clear all completed tasks at once
    clearButton.addEventListener("click", function () {
        const completedItems = todoList.querySelectorAll("li.completed");
        completedItems.forEach(function (item) {
            item.remove();
        });
        updateCount();
    });

    updateCount(); // set the starting message
}

/* ---------- Contact form confirmation (contact.html) ---------- */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
        event.preventDefault(); // this demo form does not send anywhere

        const nameValue = document.querySelector("#name").value.trim();

        // Remove any earlier confirmation before adding a new one
        const oldMessage = contactForm.querySelector(".form-success");
        if (oldMessage) {
            oldMessage.remove();
        }

        // Build and show the confirmation message
        const confirmation = document.createElement("p");
        confirmation.className = "form-success";
        confirmation.textContent = "Thanks, " + nameValue +
            "! This demo form doesn't send email — please use the direct links to reach me.";

        contactForm.appendChild(confirmation);
        contactForm.reset();
    });
}
