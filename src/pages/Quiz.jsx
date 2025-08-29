// src/pages/Quiz.jsx
import React, { useEffect, useMemo, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import allQuestions from "../data/questions";

function Quiz() {
  const [searchParams] = useSearchParams();
  const category = searchParams.get("category") || "All";
  const navigate = useNavigate();

  // Filter questions by category (All -> use all)
  const filtered = useMemo(() => {
    const base = category === "All" ? allQuestions : allQuestions.filter((q) => q.category === category);
    // deep clone and shuffle options for each question
    return base.map((q) => ({ ...q, options: [...q.options].sort(() => Math.random() - 0.5) })).sort(() => Math.random() - 0.5);
  }, [category]);

  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [showTimeout, setShowTimeout] = useState(false);

  useEffect(() => {
    // if no questions, nothing to run
    if (filtered.length === 0) return;

    if (timeLeft === 0) {
      setShowTimeout(true);
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, filtered.length]);

  useEffect(() => {
    // reset when category or filtered list changes
    setCurrentQ(0);
    setSelected(null);
    setScore(0);
    setTimeLeft(30);
    setShowTimeout(false);
  }, [category, filtered.length]);

  const handleAnswer = (option) => {
    if (showTimeout || selected) return;
    setSelected(option);
    if (option === filtered[currentQ].answer) {
      setScore((s) => s + 1);
    }
  };

  const nextQuestion = () => {
    // if last question, save score then navigate to scores page
    if (currentQ + 1 < filtered.length) {
      setCurrentQ((i) => i + 1);
      setSelected(null);
      setTimeLeft(30);
      setShowTimeout(false);
    } else {
      saveScore();
      navigate("/scores");
    }
  };

  const saveScore = () => {
    const pastScores = JSON.parse(localStorage.getItem("quizScores")) || [];
    const entry = {
      date: new Date().toLocaleString(),
      score,
      total: filtered.length,
      category,
    };
    pastScores.push(entry);
    localStorage.setItem("quizScores", JSON.stringify(pastScores));
  };

  if (filtered.length === 0) {
    return (
      <div className="container py-5">
        <div className="card quiz-card p-4 shadow-lg mx-auto text-center">
          <h4>No questions available for &quot;{category}&quot;</h4>
          <p className="text-muted">Try another category.</p>
          <div>
            <button className="btn btn-gradient me-2" onClick={() => navigate("/")}>
              Back to Home
            </button>
            <button className="btn btn-outline-light" onClick={() => navigate("/quiz?category=All")}>
              Start All Quiz
            </button>
          </div>
        </div>
      </div>
    );
  }

  const q = filtered[currentQ];

  return (
    <div className="container py-5">
      <div className="card quiz-card p-4 shadow-lg mx-auto">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <div>
            <h5 className="mb-0">Category: <span className="badge bg-info text-dark">{category}</span></h5>
            <small className="text-muted">Question {currentQ + 1} / {filtered.length}</small>
          </div>
          <div>
            <small className="fw-semibold">⏱ {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:{String(timeLeft % 60).padStart(2, "0")}</small>
          </div>
        </div>

        <div className="progress mb-3" style={{ height: 10 }}>
          <div className={`progress-bar ${timeLeft <= 5 ? "bg-danger" : "bg-info"}`} style={{ width: `${(timeLeft / 30) * 100}%` }} />
        </div>

        <p className="fs-5 fw-bold mb-3">{q.question}</p>

        {showTimeout ? (
          <p className="text-danger fw-bold">⏰ Time Out!</p>
        ) : (
          <div className="d-grid gap-2 mb-3">
            {q.options.map((opt, i) => (
              <button
                key={i}
                className={`btn option-btn ${selected ? (opt === q.answer ? "btn-correct" : opt === selected ? "btn-wrong" : "btn-secondary") : "btn-outline-light"}`}
                onClick={() => handleAnswer(opt)}
                disabled={!!selected || showTimeout}
              >
                {opt}
              </button>
            ))}
          </div>
        )}

        {selected && (
          <div className={`fw-bold mb-3 text-center ${selected === q.answer ? "text-success" : "text-danger"}`}>
            {selected === q.answer ? "✅ Correct!" : `❌ Wrong! Correct: ${q.answer}`}
          </div>
        )}

        <div className="text-end">
          <button className="btn btn-gradient" onClick={nextQuestion} disabled={!selected && !showTimeout}>
            {currentQ + 1 === filtered.length ? "Finish" : "Next ▶"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Quiz;
