import React from "react";

const SearchBar = ({ query, setQuery, searchBooks }) => {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") searchBooks();
  };

  return (
    <div className="flex justify-center mb-5">
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder="Search for books..."
        className="border rounded-l px-4 py-2 w-80 focus:outline-none"
      />
      <button
        onClick={searchBooks}
        className="bg-blue-500 text-white px-4 py-2 rounded-r hover:bg-blue-600"
      >
        Search
      </button>
    </div>
  );
};

export default SearchBar;
