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

//WORKING HERE

Book.prototype.toggleRead = function(bookId) {
   
    if (this.hasRead === 'hasRead') {
        this.hasRead = 'notRead';
        
    }  else {
            this.hasRead = 'hasRead';
        }
        displayLibrary(myLibrary);
};

function toggleReadStatus() {
    return this.toggleRead;
}


function addBookToLibrary(title, author, pages, hasRead) {

    const newBook = new Book(title, author, pages, hasRead);
    myLibrary.push(newBook);
    console.log(myLibrary);
}

function removeBookFromLibrary(bookId) {
    const bookToRemove = bookId;
    const index = myLibrary.findIndex(item => item.id === bookToRemove);
    myLibrary.splice(index, 1);
    displayLibrary(myLibrary);
    console.log(myLibrary);
}

function displayLibrary(library) {
    libraryList.replaceChildren();
    library.forEach(singleBook => {
        const newBook = document.createElement('div');

        const newTitle = document.createElement('div');
        newTitle.classList.add('bookTitle');
        newTitle.textContent = `Title: ${singleBook.title}`;
        newBook.appendChild(newTitle);

        const newAuthor = document.createElement('div');
        newAuthor.classList.add('bookAuthor');
        newAuthor.textContent = `Author: ${singleBook.author}`;
        newBook.appendChild(newAuthor);

        const newPages = document.createElement('div');
        newPages.classList.add('bookPages');
        newPages.textContent = `Pages: ${singleBook.pages}`;
        newBook.appendChild(newPages);

        const newRead = document.createElement('div');
        newRead.classList.add('bookRead');
        newRead.textContent = `Status: ${singleBook.hasRead}`;
        newBook.appendChild(newRead);

        const deleteBook = document.createElement('button');
        deleteBook.textContent = "Delete";
        deleteBook.type = "button";
        //add dataset for unique id
        deleteBook.dataset.bookId = singleBook.id;
        deleteBook.addEventListener("click", function () {
            removeBookFromLibrary(singleBook.id);
        });

         const toggleReadStatus = document.createElement('button');
        toggleReadStatus.textContent = "Toggle";
        toggleReadStatus.type = "button";
        
        toggleReadStatus.addEventListener("click", function () {
            singleBook.toggleRead(singleBook.id);
        });

        newBook.appendChild(deleteBook);
        newBook.appendChild(toggleReadStatus);


        newBook.classList.add('bookCard');




        libraryList.appendChild(newBook);
    });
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

    //render library
    displayLibrary(myLibrary);
});
