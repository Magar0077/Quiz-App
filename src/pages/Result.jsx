import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";

function Result() {
  const location = useLocation();
  const score = location.state?.score ?? 0;

  useEffect(() => {
    const history = JSON.parse(localStorage.getItem("quizHistory")) || [];
    history.push({
      score,
      date: new Date().toLocaleString(),
    });
    localStorage.setItem("quizHistory", JSON.stringify(history));
  }, [score]);

  return (
    <div className="quiz-container">
      <h1>Your Score: {score}/10</h1>

      <Link to="/">
        <button>Play Again</button>
      </Link>

      <Link to="/history">
        <button>View History</button>
      </Link>
    </div>
  );
}

export default Result;
