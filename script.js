const myLibrary = [];

function Book(id, title, author, pages, isRead) {
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.isRead = isRead;
}

function addBookToLibrary(newBook) {
  const bookID = crypto.randomUUID();

  const book = new Book(
    bookID,
    newBook.title,
    newBook.author,
    newBook.page,
    newBook.isRead
  );

  myLibrary.push(book);
}
