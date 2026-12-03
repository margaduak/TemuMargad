const books = [
    { title: "The Great Gatsby", author: "F. Scott Fitzgerald", price: 10 },
    { title: "To Kill a Mockingbird", author: "Harper Lee", price: 12 },
    { title: "1984", author: "George Orwell", price: 15 },
    { title: "Pride and Prejudice", author: "Jane Austen", price: 9 },
];

let cartCount = 0;

function displayBooks() {
    const bookList = document.getElementById("book-list");
    books.forEach((book) => {
        const bookItem = document.createElement("div");
        bookItem.className = "book";
        bookItem.innerHTML = `
            <h3>${book.title}</h3>
            <p>by ${book.author}</p>
            <p>Price: $${book.price}</p>
            <button class="button" onclick="addToCart(${book.price})">Add to Cart</button>
        `;
        bookList.appendChild(bookItem);
    });
}

function addToCart(price) {
    cartCount++;
    document.getElementById("cart-count").innerText = cartCount;
    alert(`Added to cart: $${price}`);
}

document.getElementById("checkout-button").addEventListener("click", () => {
    document.getElementById("modal-cart-count").innerText = cartCount;
    document.getElementById("checkout-modal").style.display = "block";
});

document.getElementById("close-button").addEventListener("click", () => {
    document.getElementById("checkout-modal").style.display = "none";
});

document.getElementById("confirm-button").addEventListener("click", () => {
    alert(`Transaction confirmed: ${cartCount} items purchased!`);
    cartCount = 0; // Reset cart
    document.getElementById("cart-count").innerText = cartCount;
    document.getElementById("checkout-modal").style.display = "none";
});

window.onclick = function(event) {
    const modal = document.getElementById("checkout-modal");
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

displayBooks();
