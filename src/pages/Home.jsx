// src/pages/Home.jsx
import React from "react";
import { useNavigate } from "react-router-dom";
import questions from "../data/questions";

function Home() {
  const navigate = useNavigate();

  // build unique category list + "All"
  const categories = ["All", ...Array.from(new Set(questions.map((q) => q.category)))];

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 text-center">
      <div className="home-hero p-5">
        <h1 className="text-white mb-3">Welcome to the Quiz App 🎯</h1>
        <p className="text-light-50 mb-4 fs-5">
          Choose a category and test your knowledge — each question has a 30s timer.
        </p>

        <div className="mb-4">
          <div className="d-flex flex-wrap gap-2 justify-content-center">
            {categories.map((cat) => (
              <button
                key={cat}
                className="btn btn-outline-light"
                onClick={() => navigate(`/quiz?category=${encodeURIComponent(cat)}`)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div>
          <button className="btn btn-gradient btn-lg me-3" onClick={() => navigate("/quiz?category=All")}>
            Start Quiz (All)
          </button>
          <button className="btn btn-outline-light btn-lg" onClick={() => navigate("/scores")}>
            View Scores
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
