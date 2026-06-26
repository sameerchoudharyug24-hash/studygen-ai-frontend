const Flashcards = ({ flashcards }) => {
  return (
    <div className="card-grid">
      {flashcards?.map((card, index) => (
        <div className="study-card" key={index}>
          <span className="card-label">Flashcard {index + 1}</span>
          <h3>{card.question}</h3>
          <p>{card.answer}</p>
        </div>
      ))}
    </div>
  );
};

export default Flashcards;