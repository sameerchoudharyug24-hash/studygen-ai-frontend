const Summary = ({ data }) => {
  return (
    <div className="content-section">
      <h3>Summary</h3>
      <p className="summary-text">{data.summary}</p>

      <h3>Key Points</h3>
      <ul className="key-points">
        {data.keyPoints?.map((point, index) => (
          <li key={index}>{point}</li>
        ))}
      </ul>
    </div>
  );
};

export default Summary;