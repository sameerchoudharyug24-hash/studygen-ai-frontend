const Notes = ({ notes }) => {
  return (
    <div className="card-grid">
      {notes?.map((note, index) => (
        <div className="study-card" key={index}>
          <span className="card-label">Note {index + 1}</span>
          <h3>{note.heading}</h3>
          <p>{note.content}</p>
        </div>
      ))}
    </div>
  );
};

export default Notes;