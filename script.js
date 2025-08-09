document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');
    const messageInput = document.getElementById('message');

    const nameError = document.getElementById('nameError');
    const emailError = document.getElementById('emailError');
    const messageError = document.getElementById('messageError');

    contactForm.addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent default form submission

        let isValid = true;

        // Reset error messages
        nameError.textContent = '';
        emailError.textContent = '';
        messageError.textContent = '';

        // Validate Name
        if (nameInput.value.trim() === '') {
            nameError.textContent = 'Name is required.';
            isValid = false;
        }

        // Validate Email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailInput.value.trim() === '') {
            emailError.textContent = 'Email is required.';
            isValid = false;
        } else if (!emailPattern.test(emailInput.value.trim())) {
            emailError.textContent = 'Please enter a valid email address.';
            isValid = false;
        }

        // Validate Message
        if (messageInput.value.trim() === '') {
            messageError.textContent = 'Message is required.';
            isValid = false;
        }

        if (isValid) {
            alert('Form submitted successfully!');
            // In a real application, you would send this data to a server
            contactForm.reset(); // Clear the form after successful submission
        }
    });

    // --- To-Do List JavaScript ---
    const todoInput = document.getElementById('todoInput');
    const addTodoBtn = document.getElementById('addTodoBtn');
    const todoList = document.getElementById('todoList');

    addTodoBtn.addEventListener('click', addTodo);
    todoInput.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            addTodo();
        }
    });

    function addTodo() {
        const todoText = todoInput.value.trim();

        if (todoText !== '') {
            const listItem = document.createElement('li');
            listItem.innerHTML = `
                <span>${todoText}</span>
                <button class="remove-btn">Remove</button>
            `;
            todoList.appendChild(listItem);
            todoInput.value = ''; // Clear input field

            // Add event listener to the new remove button
            listItem.querySelector('.remove-btn').addEventListener('click', function() {
                todoList.removeChild(listItem);
            });

            // Add event listener for toggling completion (optional, but common for To-Do lists)
            listItem.querySelector('span').addEventListener('click', function() {
                listItem.classList.toggle('completed');
            });
        }
    }
});