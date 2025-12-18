// Problem 2: Composition - Library and Book
// Implement your Book and Library classes below

class Book {
    constructor(title, author, isbn){
        this.title = title
        this.author = author
        this. isbn = isbn
        this.isAvailable = true
    }
    
}

class Library {
    constructor(name){
        this.name = name
        this.books = []
        this.checkout = []
    }
    addBook(book){
        this.books.push(book)
    }
    checkoutBook(bookName){
        const findbooks = this.books.find((book) => book.name === bookName)
        
        if(findbooks !== Library){
            return false;
        } else {
            this.books = this.books.filter((book) => book.name !== bookName)
            this.checkout.push(findbooks)
            return true
        }
    }
    returnBook(bookName){
        const findbooks = this.checkout.find((book) => book.name === bookName)
        if (findbooks) {
            findbooks.isAvailable = true;
    } if (!findbooks){
        return false;
    } else {

    }
    }
    getBooks(){
        return this.books.length + this.checkout.length
    }
    getCheckOut(){
        return this.checkout
    }
}

module.exports = { Book, Library };
