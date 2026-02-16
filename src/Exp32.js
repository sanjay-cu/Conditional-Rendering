import React, { useState } from "react";

export default function Exp32() {
  const [books, setBooks] = useState([
    { id: 1, title: "React Basics" },
    { id: 2, title: "JavaScript Guide" }
  ]);

  const [search, setSearch] = useState("");
  const [newBook, setNewBook] = useState("");

  const addBook = () => {
    if (newBook.trim() !== "") {
      setBooks([...books, { id: Date.now(), title: newBook }]);
      setNewBook("");
    }
  };

  const removeBook = (id) => {
    setBooks(books.filter(book => book.id !== id));
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h1>Library Management System</h1>

      <input
        type="text"
        placeholder="Search book"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Add new book"
        value={newBook}
        onChange={(e) => setNewBook(e.target.value)}
      />
      <button onClick={addBook}>Add</button>

      <ul>
        {filteredBooks.map(book => (
          <li key={book.id}>
            {book.title}
            <button onClick={() => removeBook(book.id)}>Remove</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
