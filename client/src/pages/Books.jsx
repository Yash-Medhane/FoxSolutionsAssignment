import React, { useState, useEffect } from "react";
import axios from "axios";

const Books = () => {
  const [books, setBooks] = useState([]);
  const [bookId, setBookId] = useState("");
  const [bookName, setBookName] = useState("");
  const [author, setAuthor] = useState("");
  const [libraryId, setLibraryId] = useState("5121");
  const [price, setPrice] = useState(0);
  const [editingBookId, setEditingBookId] = useState(null);
  const [bookNameError, setBookNameError] = useState("");

  useEffect(() => {
    fetchBooks();
  }, []);

const validateBookName = (name) => {
  if (name.trim() === "") {
    return "Book name is required.";
  }
  if (name.length < 3) {
    return "Book name must be at least 3 characters long.";
  }
  if (name.length > 40) {
    return "Book name must be at most 35 characters long.";
  }
  
  if (!/^[a-zA-Z\s]*$/.test(name)) {
    return "Book name can only contain alphabets and spaces.";
  }

  return "";
};

  const fetchBooks = async () => {
    try {
      const response = await axios.get(
        `http://localhost:5000/books/${5121}/getBooks`
      );
      setBooks(response.data);
    } catch (error) {
      console.error("Error fetching books:", error);
      const errorMessage = error.response?.data || "Failed to fetch books.";
      window.alert(errorMessage);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Run validation before submitting the form
    const bookNameValidationError = validateBookName(bookName);
    setBookNameError(bookNameValidationError);

    if (bookNameValidationError) {
      return; // Stop form submission if there is a validation error
    }

    try {
      if (editingBookId) {
        const response = await axios.put(
          `http://localhost:5000/books/${5121}/updateBook/${editingBookId}`,
          { bookId, bookName, author, libraryId, price }
        );
        setBooks(
          books.map((b) => (b._id === editingBookId ? response.data : b))
        );
        setEditingBookId(null);
      } else {
        const response = await axios.post(
          `http://localhost:5000/books/${5121}/addBook`,
          { bookId, bookName, author, libraryId, price }
        );
        setBooks([...books, response.data]);
      }
      resetForm();
    } catch (error) {
      console.error("Error saving book:", error);
      const errorMessage = error.response?.data || "Failed to save book.";
      window.alert(errorMessage);
    }
  };

  const handleEdit = (book) => {
    setBookId(book.bookId);
    setBookName(book.bookName);
    setAuthor(book.author);
    setLibraryId(book.libraryId);
    setPrice(book.price);
    setEditingBookId(book._id);
    setBookNameError(""); // Clear any previous validation errors
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      await axios.delete(
        `http://localhost:5000/books/${5121}/deleteBook/${id}`
      );
      setBooks(books.filter((b) => b._id !== id));
    } catch (error) {
      console.error("Error deleting book:", error);
      const errorMessage = error.response?.data || "Failed to delete book.";
      window.alert(errorMessage);
    }
  };

  const resetForm = () => {
    setBookId("");
    setBookName("");
    setAuthor("");
    setLibraryId("5121");
    setPrice(0);
    setEditingBookId(null);
    setBookNameError(""); // Clear validation error on reset
  };

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">Books</h1>

      <table className="w-full border mb-6">
        <thead className="bg-gray-100">
          <tr>
            <th className="border px-3 py-2">Book ID</th>
            <th className="border px-3 py-2">Book Name</th>
            <th className="border px-3 py-2">Author</th>
            <th className="border px-3 py-2">Library ID</th>
            <th className="border px-3 py-2">Price</th>
            <th className="border px-3 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {books.length > 0 ? (
            books.map((book) => (
              <tr key={book._id} className="hover:bg-gray-50">
                <td className="border px-3 py-2">{book.bookId}</td>
                <td className="border px-3 py-2">{book.bookName}</td>
                <td className="border px-3 py-2">{book.author}</td>
                <td className="border px-3 py-2">{book.libraryId}</td>
                <td className="border px-3 py-2">{book.price}</td>
                <td className="border px-3 py-2 space-x-2">
                  <button
                    onClick={() => handleEdit(book)}
                    className="bg-yellow-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(book._id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan="6"
                className="text-center py-4 text-gray-500 border"
              >
                No books found
              </td>
            </tr>
          )}
        </tbody>
      </table>

      <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm mb-1">Book ID</label>
          <input
            type="text"
            value={bookId}
            onChange={(e) => setBookId(e.target.value)}
            className="border rounded p-2 w-full"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Book Name</label>
          <input
            type="text"
            value={bookName}
            onChange={(e) => {
              setBookName(e.target.value);
              setBookNameError(validateBookName(e.target.value));
            }}
            className={`border rounded p-2 w-full ${bookNameError ? 'border-red-500' : ''}`}
            required
          />
          {bookNameError && (
            <span className="text-red-500 text-xs mt-1">{bookNameError}</span>
          )}
        </div>
        <div>
          <label className="block text-sm mb-1">Author</label>
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            className="border rounded p-2 w-full"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Library ID</label>
          <input
            type="text"
            value={libraryId}
            onChange={(e) => setLibraryId(e.target.value)}
            className="border rounded p-2 w-full"
            required
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Price</label>
          <input
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            className="border rounded p-2 w-full"
            required
          />
        </div>

        <div className="col-span-2 flex gap-2 mt-2">
          {editingBookId && (
            <button
              type="button"
              onClick={resetForm}
              className="bg-gray-400 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
          <button
            type="submit"
            className={`${
              editingBookId ? "bg-yellow-500" : "bg-blue-500"
            } text-white px-4 py-2 rounded`}
          >
            {editingBookId ? "Update Book" : "Add Book"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Books;