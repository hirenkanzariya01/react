import React, { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [rating, setRating] = useState("5");
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const [reviews, setReviews] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (name.trim() === "" || comment.trim() === "") {
      setError("Please enter both your name and a comment.");
      return;
    }

    const newReview = {
      id: Date.now(),
      name: name,
      rating: rating,
      comment: comment,
    };

    setReviews([newReview, ...reviews]);

    setName("");
    setRating("5");
    setComment("");
    setError("");
  };

  const handleDelete = (id) => {
    const updatedList = reviews.filter((item) => item.id !== id);
    setReviews(updatedList);
  };

  return (
    <div className="container">
      <h1>Comment & Review App</h1>

      <form className="form" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <select value={rating} onChange={(e) => setRating(e.target.value)}>
          <option value="5">5 Stars</option>
          <option value="4">4 Stars</option>
          <option value="3">3 Stars</option>
          <option value="2">2 Stars</option>
          <option value="1">1 Star</option>
        </select>

        <textarea
          rows="3"
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
        />

        {error && <p className="error">{error}</p>}

        <button type="submit">Post Review</button>
      </form>

      <hr />

      <h2>All Reviews</h2>

      {reviews.length === 0 ? (
        <p className="empty">No reviews yet. Be the first to comment!</p>
      ) : (
        reviews.map((item) => (
          <div key={item.id} className="card">
            <div className="card-header">
              <strong>{item.name}</strong>
              <span>⭐ {item.rating}/5</span>
            </div>
            <p>{item.comment}</p>
            <button
              className="delete-btn"
              onClick={() => handleDelete(item.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default App;