"use strict";
document.addEventListener("DOMContentLoaded", () => {
    const addBookForm = document.getElementById("addBookForm");
    const titleInput = document.getElementById("titleInput");
    const authorInput = document.getElementById("authorInput");
    const categoryInput = document.getElementById("categoryInput");
    const locationInput = document.getElementById("locationInput");
    addBookForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const title = titleInput.value.trim();
        const author = authorInput.value.trim();
        const category = categoryInput.value.trim();
        const location = locationInput.value.trim();
        if (!title || !author || !category)
            return;
        const confirmAdd = confirm(`Are you sure you want to add the book "${title}" by ${author}?`);
        if (!confirmAdd)
            return;
        if (location) {
            library.addBook(new ReferenceBook(title, author, category, location));
        }
        else {
            library.addBook(new Book(title, author, category));
        }
        saveLibrary();
        renderDashboard(library.getBooks());
        titleInput.value = "";
        authorInput.value = "";
        categoryInput.value = "";
        locationInput.value = "";
    });
    const dashboardBody = document.getElementById("dashboardBody");
    function renderDashboard(books) {
        dashboardBody.innerHTML = "";
        books.forEach(book => {
            const row = document.createElement("tr");
            row.innerHTML = `
            <td>${book.getTitle()}</td>
            <td>${book.getAuthor()}</td>
            <td>${book.getCategory()}</td>
            <td>
                <button class="toggle-status-btn ${book.getAvailability() ? "available" : "notavailable"}">
                    ${book.getAvailability() ? "Available" : "Not Available"}
                </button>
            </td>
            <td>
                <button class="delete-btn">Delete</button>
            </td>
        `;
            // تغيير الحالة
            const toggleBtn = row.querySelector(".toggle-status-btn");
            toggleBtn.addEventListener("click", () => {
                library.toggleAvailability(book.getTitle());
                saveLibrary();
                renderDashboard(library.getBooks());
                renderBooks(library.getBooks());
            });
            const deleteBtn = row.querySelector(".delete-btn");
            // الحذف
            deleteBtn.addEventListener("click", () => {
                const confirmDelete = confirm(`Are you sure you want to delete "${book.getTitle()}"?`);
                if (!confirmDelete)
                    return;
                library.removeBook(book.getTitle());
                saveLibrary();
                renderDashboard(library.getBooks());
                renderBooks(library.getBooks());
            });
            dashboardBody.appendChild(row);
        });
    }
    renderDashboard(library.getBooks());
});
