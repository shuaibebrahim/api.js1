// TODO: Store the API's base URL in a constant
const API_URL = "https://matthew-dean-brown.github.io/lifechoices_api/";

// TODO: Use fetch() with .then() to get all books
fetch(`${API_URL}/books`)
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }
        return response.json();
    })
    .then(books => {
        console.log("All Books:", books);
    })
    .catch(error => {
        console.log("Sorry, something went wrong:", error.message);
    });


// TODO: Rewrite the same request using async/await
async function getBooks() {
    try {
        const response = await fetch(`${API_URL}/books`);

        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }

        const books = await response.json();

        console.log("Books using async/await:", books);

    } catch (error) {
        console.log("Sorry, could not get books:", error.message);
    }
}

getBooks();


// TODO: Fetch a single book by its ID
async function getBookById(id) {
    try {
        const response = await fetch(`${API_URL}/books/${id}`);

        if (!response.ok) {
            throw new Error("Book not found");
        }

        const book = await response.json();

        console.log(`Book Title: ${book.title}, Year: ${book.year}`);

    } catch (error) {
        console.log("Sorry, could not find that book:", error.message);
    }
}

// Get book with ID 4
getBookById(4);


// TODO: Test an unsuccessful request with /books/999
getBookById(999);


// TODO: Fetch authors and members at the same time using Promise.all()
async function getAuthorsAndMembers() {
    try {
        const [authorsResponse, membersResponse] = await Promise.all([
            fetch(`${API_URL}/authors`),
            fetch(`${API_URL}/members`)
        ]);

        if (!authorsResponse.ok || !membersResponse.ok) {
            throw new Error("Failed to fetch authors or members");
        }

        const authors = await authorsResponse.json();
        const members = await membersResponse.json();

        console.log("Authors:", authors);
        console.log("Members:", members);

    } catch (error) {
        console.log("Sorry, could not load authors and members:", error.message);
    }
}

getAuthorsAndMembers();