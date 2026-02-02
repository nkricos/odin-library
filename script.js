const myLibrary = [];
const addBook = document.getElementById('addBook');
const libraryList = document.getElementById('libraryList');

function Book(title, author, pages, hasRead) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
    this.sayInfo = function () {
        console.log(`${this.id}, ${this.title} by ${this.author}, ${this.pages} pages, ${this.hasRead}`);
    }
    return (this.id, this.title, this.author, this.pages, this.hasRead);
}

function addBookToLibrary(title, author, pages, hasRead) {

    const newBook = new Book(title, author, pages, hasRead);
    myLibrary.push(newBook);
    console.log(myLibrary);
}

// event listener for addBook form
addBook.addEventListener('submit', function (event) {
    // prevent  default form submission
    event.preventDefault();

    // form validation
    const bookTitle = document.getElementById('title');
    const titleValue = bookTitle.value;

    if (titleValue === "") {
        libraryList.textContent = "Title cannot be empty!";
        return;
    }

    const bookAuthor = document.getElementById('author');
    const authorValue = bookAuthor.value;

    if (authorValue === "") {
        libraryList.textContent = "Author cannot be empty!";
        return;
    }

    const bookPages = document.getElementById('pages');
    const pagesValue = bookPages.value;

    if (pagesValue === "") {
        libraryList.textContent = "Pages cannot be empty!";
        return;
    }

    const bookRead = document.querySelector('input[name="read"]:checked');

    const readValue = bookRead.value;

    if (readValue === "") {
        libraryList.textContent = "Book read must be specified!";
        return;
    }

    // process data
    addBookToLibrary(titleValue, authorValue, pagesValue, readValue);
    console.log(myLibrary);
    libraryList.textContent = `Form submitted successfully (${myLibrary})!`;
});
