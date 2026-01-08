const bookshelf = document.querySelector(".bookshelf");

class Book {
  constructor(id, title, author, pages, isRead) {
    this.id = id;
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.isRead = isRead;
  }

  toggleRead() {
    this.isRead = !this.isRead;
  }
}

class Library {
  static myLibrary = [];

  static addBookToLibrary(newBook) {
    const bookID = crypto.randomUUID();

    const book = new Book(
      bookID,
      newBook.title,
      newBook.author,
      newBook.pages,
      newBook.isRead
    );

    this.myLibrary.push(book);
  }
}

class UI {
  static renderBookshelf() {
    bookshelf.innerHTML = "";

    Library.myLibrary.forEach((book) => {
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
  }
}

// TOGGLE AND REMOVE BUTTON
bookshelf.addEventListener("click", (e) => {
  const bookID = e.target.dataset.id;

  if (!bookID) return;

  if (e.target.classList.contains("toggle-button")) {
    const book = Library.myLibrary.find((b) => b.id === bookID);
    if (book) {
      book.toggleRead();
      UI.renderBookshelf();
    }
  }

  if (e.target.classList.contains("remove-button")) {
    const bookIndex = Library.myLibrary.findIndex((b) => b.id === bookID);
    if (bookIndex !== -1) {
      Library.myLibrary.splice(bookIndex, 1);
      UI.renderBookshelf();
    }
  }
});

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

  Library.addBookToLibrary(book);
  UI.renderBookshelf();

  addBook.reset();
});
