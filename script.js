const myLibrary = [];

function Book(title, author, pages, hasRead) {
    if (!new.target) {
        throw Error("You must use the 'new' operator to call the constructor");
    }
    this.id = crypto.randomUUID();
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.hasRead = hasRead;
    this.sayInfo = function() {
        console.log(`${this.id}, ${this.title} by ${this.author}, ${this.pages} pages, ${this.hasRead}`);
    }
    return(this.id, this.title, this.author, this.pages, this.hasRead);
}

function addBookToLibrary(title, author, pages, hasRead) {
     
    const newBook = new Book(title, author, pages, hasRead);
    myLibrary.push(newBook);
    console.log(myLibrary);
}