import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="quiz-container">
      <h1>Quiz App</h1>
      <p>This quiz contains 10 multiple choice questions. Test your knowledge!</p>

      <Link to="/quiz">
        <button>Start Quiz</button>
      </Link>

      <Link to="/history">
        <button>View History</button>
      </Link>
    </div>
  );
}

export default Home;
