import React, { useState } from "react";
import axios from "axios";
import SearchBar from "./SearchBar";
import BookList from "./BookList";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  // 👇 This function goes here (inside App)
  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const url = `https://openlibrary.org/search.json?title=${query}`;
      const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(
        url
      )}`;
      const res = await axios.get(proxyUrl);
      const data = res.data.docs ? res.data : JSON.parse(res.data);
      setBooks(data.docs.slice(0, 20));
    } catch (err) {
      console.error("API fetch error:", err);
      setBooks([]);
      alert("Failed to fetch books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-5">
      <h1 className="text-3xl font-bold text-center mb-5">Book Finder</h1>
      <SearchBar query={query} setQuery={setQuery} searchBooks={searchBooks} />
      {loading ? (
        <p className="text-center mt-5">Loading...</p>
      ) : (
        <BookList books={books} />
      )}
    </div>
  );
}

export default App;
