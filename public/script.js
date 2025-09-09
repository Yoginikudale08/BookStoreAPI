// Fetch all books
async function getBooks() {
    const response = await fetch("/api/books");
    const books = await response.json();
    
    const bookList = document.getElementById("bookList");
    bookList.innerHTML = "";

    books.forEach(book => {
        const li = document.createElement("li");
        li.textContent = `${book.title} by ${book.author} (${book.genre})`;
        bookList.appendChild(li);
    });
}

// Add a book
async function addBook() {
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const genre = document.getElementById("genre").value;

    if (!title || !author || !genre) {
        alert("All fields are required!");
        return;
    }

    await fetch("/api/books", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, author, genre }),
    });

    document.getElementById("title").value = "";
    document.getElementById("author").value = "";
    document.getElementById("genre").value = "";

    getBooks();
}

// Search books
async function searchBooks() {
    const query = document.getElementById("searchQuery").value;
    const response = await fetch(`/api/books/search?query=${query}`);
    const books = await response.json();

    const bookList = document.getElementById("bookList");
    bookList.innerHTML = "";

    books.forEach(book => {
        const li = document.createElement("li");
        li.textContent = `${book.title} by ${book.author} (${book.genre})`;
        bookList.appendChild(li);
    });
}

// Load books on page load
window.onload = getBooks;
