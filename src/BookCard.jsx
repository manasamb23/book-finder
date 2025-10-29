import React from "react";

const BookCard = ({ book }) => {
  const coverId = book.cover_i;
  const coverUrl = coverId
    ? `https://covers.openlibrary.org/b/id/${coverId}-M.jpg`
    : "https://via.placeholder.com/150x200?text=No+Cover";

  return (
    <div className="bg-white p-3 rounded shadow hover:shadow-lg transition">
      <img
        src={coverUrl}
        alt={book.title}
        className="w-full h-60 object-cover mb-3 rounded"
      />
      <h2 className="font-bold">{book.title}</h2>
      <p className="text-gray-600">{book.author_name?.join(", ")}</p>
    </div>
  );
};

export default BookCard;
