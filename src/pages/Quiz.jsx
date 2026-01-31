import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [options, setOptions] = useState([]);
  const [quizFinished, setQuizFinished] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    async function fetchData() {
      const res = await fetch("https://opentdb.com/api.php?amount=10&type=multiple");
      const data = await res.json();
      setQuestions(data.results);
      setLoading(false);
    }
    fetchData();
  }, []);

  useEffect(() => {
    if (questions.length === 0) return;
    const current = questions[index];
    const shuffledOptions = [...current.incorrect_answers, current.correct_answer].sort(() => Math.random() - 0.5);
    setOptions(shuffledOptions);
  }, [questions, index]);

  useEffect(() => {
    if (quizFinished) {
      navigate("/result", { state: { score } });
    }
  }, [quizFinished, navigate, score]);

  if (loading) return <div className="quiz-container">Loading...</div>;
  if (questions.length === 0) return <div className="quiz-container">No Questions Found</div>;

  const current = questions[index];

  const handleAnswer = (option) => {
    if (option === current.correct_answer) setScore(prev => prev + 1);
    if (index + 1 < questions.length) setIndex(prev => prev + 1);
    else setQuizFinished(true);
  };

  return (
    <div className="quiz-container">
      <h2>Question {index + 1} of {questions.length}</h2>
      <p dangerouslySetInnerHTML={{ __html: current.question }} />
      {options.map((opt, i) => (
        <button key={i} onClick={() => handleAnswer(opt)}>
          <span dangerouslySetInnerHTML={{ __html: opt }} />
        </button>
      ))}
    </div>
  );
}
