// src/pages/Scores.jsx
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Scores() {
  const [scores, setScores] = useState([]);

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("quizScores")) || [];
    setScores(stored);
  }, []);

  const clearScores = () => {
    localStorage.removeItem("quizScores");
    setScores([]);
  };

  return (
    <div className="container py-5 text-center">
      <div className="card scores-card p-4 shadow-lg mx-auto">
        <h2 className="mb-4">🏆 Past Scores</h2>
        {scores.length === 0 ? (
          <p className="text-light-50">No scores yet. Play a quiz!</p>
        ) : (
          <ul className="list-group">
            {scores.slice().reverse().map((s, i) => (
              <li key={i} className="list-group-item d-flex justify-content-between align-items-center">
                <div className="text-start">
                  <div className="fw-semibold">{s.score}/{s.total} <small className="text-muted">({s.category || "All"})</small></div>
                  <div className="small text-muted">{s.date}</div>
                </div>
                <div />
              </li>
            ))}
          </ul>
        )}
        <div className="mt-4">
          <Link to="/quiz?category=All" className="btn btn-gradient me-2">Play Again ▶</Link>
          <button className="btn btn-outline-danger" onClick={clearScores} disabled={!scores.length}>Clear Scores</button>
        </div>
      </div>
    </div>
  );
}

export default Scores;
