const Quiz = ({ quiz }) => {
  return (
    <div className="quiz-list">
      {quiz?.map((item, index) => (
        <div className="quiz-card" key={index}>
          <h3>
            {index + 1}. {item.question}
          </h3>

          <div className="options">
            {item.options?.map((option, optionIndex) => (
              <p key={optionIndex}>{option}</p>
            ))}
          </div>

          <p className="answer">
            <strong>Correct Answer:</strong> {item.correctAnswer}
          </p>

          <p className="explanation">
            <strong>Explanation:</strong> {item.explanation}
          </p>
        </div>
      ))}
    </div>
  );
};

export default Quiz;