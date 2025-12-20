const bookshelf = document.querySelector(".bookshelf");

const myLibrary = [];

function Book(id, title, author, pages, isRead) {
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

Book.prototype.toggleRead = function () {
  this.isRead = !this.isRead;
};

function addBookToLibrary(newBook) {
  const bookID = crypto.randomUUID();

  const book = new Book(
    bookID,
    newBook.title,
    newBook.author,
    newBook.pages,
    newBook.isRead
  );

  myLibrary.push(book);
}

function renderBookshelf() {
  bookshelf.innerHTML = "";

  myLibrary.forEach((book) => {
    const bookCard = document.createElement("div");
    bookCard.classList.add("book-card");

    bookCard.innerHTML = `
      <div class="title">${book.title}</div>
      <div class="author">${book.author}</div>
      <div class="pages">${book.pages} pages</div>
      <button class="toggle-button" data-id="${book.id}">${
      book.isRead ? "Read" : "Unread"
    }</button>
      <button class="remove-button" data-id="${book.id}">&times;</button>
    `;

    bookshelf.appendChild(bookCard);
  });

  const toggleButtons = document.querySelectorAll(".toggle-button");

  toggleButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const bookID = e.currentTarget.dataset.id;
      const bookToggle = myLibrary.find((book) => book.id === bookID);

      if (!bookToggle) return;

      bookToggle.toggleRead();
      renderBookshelf();
    });
  });

  const removeButtons = document.querySelectorAll(".remove-button");

  removeButtons.forEach((button) => {
    button.addEventListener("click", (e) => {
      const bookID = e.currentTarget.dataset.id;
      const bookIndex = myLibrary.findIndex((book) => book.id === bookID);

      if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
        renderBookshelf();
      }
    });
  });
}

// ADD BOOK BUTTON
const addBook = document.querySelector(".add-book-form");

addBook.addEventListener("submit", (e) => {
  e.preventDefault();

  const bookTitle = document.getElementById("title").value;
  const bookAuthor = document.getElementById("author").value;
  const bookPages = document.getElementById("pages").value;
  const bookIsRead = document.querySelector(
    'input[name="new-book-state"]:checked'
  ).value;

  const book = {
    title: bookTitle,
    author: bookAuthor,
    pages: Number(bookPages),
    isRead: bookIsRead === "true",
  };

  addBookToLibrary(book);
  renderBookshelf();

  addBook.reset();
});
