import { Link } from "react-router-dom";

function History() {
  const history = JSON.parse(localStorage.getItem("quizHistory")) || [];

  return (
    <div className="quiz-container">
      <h1>Quiz History</h1>

      {history.length === 0 ? (
        <p>No attempts yet.</p>
      ) : (
        history.map((attempt, i) => (
          <p key={i}>
            Attempt {i + 1}: {attempt.score}/10 — {attempt.date}
          </p>
        ))
      )}

      <Link to="/">
        <button>Back Home</button>
      </Link>
    </div>
  );
}

export default History;
