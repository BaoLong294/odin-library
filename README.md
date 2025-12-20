# ODIN LIBRARY

## Introduction

Odin Library is a simple browser based library app built as part of the JavaScript course in The Odin Project. The goal is to practise working with objects, prototypes, DOM manipulation, and event handling by building a small app that can add, display, update, and remove books.

## Initial goals of the project

- Apply and reinforce HTML knowledge to structure the user interface.
- Build a clean layout and visual styling with CSS, focusing on Grid based layout.
- Implement interactive behaviour with vanilla JavaScript, including event handling.
- Practise managing application state using a central data array instead of manipulating the DOM directly.
- Understand and apply constructor functions, prototypes, and prototypal inheritance in JavaScript.

## Technologies used

- HTML5
- CSS3 (Grid Layout, basic styling)
- JavaScript (ES6+)
- Git, GitHub
- VS Code

## Completed features

- Store all book objects in a central myLibrary array.
- Add new books through a form without reloading the page.
- Generate a stable unique id for each book using crypto.randomUUID().
- Render books as cards from the data model.
- Remove a book from the library using a remove button tied to the book id.
- Toggle read status using a Book.prototype method and update the UI by re rendering.

## Skills demonstrated

- **DOM manipulation:** Create and update book card elements based on application data.
- **Event handling:** Handle form submit, remove actions, and toggle interactions.
- **State management:** Treat myLibrary as the source of truth, then re render the UI from it.
- **JavaScript OOP basics:** Use constructor functions to create book instances with shared behaviour.
- **Prototypal inheritance:** Add shared methods through Book.prototype such as toggling read state.
- **Version control:** Use Git commits to track progress and changes clearly.

## Lessons learned

- **Biggest challenge:** Keeping UI changes in sync with the real data state, especially for read status.
- **How I solved it:** Update the book object state first, then re render the bookshelf from myLibrary.

## Credits, Attribution

- **The Odin Project:**
  - Author: The Odin Project contributors.
  - Source: https://www.theodinproject.com
  - License: Educational content, used as project guidance.

## Contact

- GitHub: [@BaoLong294](https://github.com/BaoLong294)
- Email: longbao2904@gmail.com
- LinkedIn: [Long Bảo](https://www.linkedin.com/in/long-b%E1%BA%A3o-a9226a377/)
