import { useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([
    {
      id: 1,
      title: "Atomic Habits",
      author: "James Clear",
      genre: "Self Help",
      year: 2018,
    },
  ]);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [genre, setGenre] = useState("");
  const [year, setYear] = useState("");

  const [search, setSearch] = useState("");
  const [filterGenre, setFilterGenre] = useState("All");
  const [editId, setEditId] = useState(null);

  const addOrUpdateBook = () => {
    if (!title || !author || !genre || !year) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      setBooks(
        books.map((book) =>
          book.id === editId
            ? { ...book, title, author, genre, year }
            : book
        )
      );

      setEditId(null);
    } else {
      const newBook = {
        id: Date.now(),
        title,
        author,
        genre,
        year,
      };

      setBooks([...books, newBook]);
    }

    setTitle("");
    setAuthor("");
    setGenre("");
    setYear("");
  };

  const deleteBook = (id) => {
    setBooks(books.filter((book) => book.id !== id));
  };

  const editBook = (book) => {
    setTitle(book.title);
    setAuthor(book.author);
    setGenre(book.genre);
    setYear(book.year);
    setEditId(book.id);
  };

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(search.toLowerCase()) ||
      book.author.toLowerCase().includes(search.toLowerCase());

    const matchesGenre =
      filterGenre === "All" || book.genre === filterGenre;

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="container">
      <h1>📚 Book Management System</h1>

      <input
        type="text"
        placeholder="Search by Title or Author"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <br />
      <br />

      <select
        value={filterGenre}
        onChange={(e) => setFilterGenre(e.target.value)}
      >
        <option value="All">All Genres</option>
        <option value="Fantasy">Fantasy</option>
        <option value="Self Help">Self Help</option>
        <option value="Novel">Novel</option>
      </select>

      <br />
      <br />

      <div className="form">
        <input
          type="text"
          placeholder="Book Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <input
          type="text"
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
        />

        <input
          type="text"
          placeholder="Genre"
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
        />

        <input
          type="number"
          placeholder="Publication Year"
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <button onClick={addOrUpdateBook}>
          {editId ? "Update Book" : "Add Book"}
        </button>
      </div>

      <h2>Book List</h2>

      {filteredBooks.map((book) => (
        <div key={book.id} className="book-card">
          <h3>{book.title}</h3>
          <p>Author: {book.author}</p>
          <p>Genre: {book.genre}</p>
          <p>Year: {book.year}</p>

          <button onClick={() => editBook(book)}>
            Edit
          </button>

          <button
            style={{ marginLeft: "10px" }}
            onClick={() => deleteBook(book.id)}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App;