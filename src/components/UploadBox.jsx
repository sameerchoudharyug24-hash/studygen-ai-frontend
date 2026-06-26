const UploadBox = ({ file, setFile, handleGenerate, loading, error }) => {
  return (
    <section className="upload-box">
      <div>
        <h2>Upload your PDF</h2>
        <p>Select a PDF and generate complete study material instantly.</p>
      </div>

      <form onSubmit={handleGenerate} className="upload-form">
        <label className="file-input">
          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />
          <span>{file ? file.name : "Choose PDF File"}</span>
        </label>

        <button type="submit" disabled={loading}>
          {loading ? "Generating..." : "Generate Study Material"}
        </button>
      </form>

      {error && <p className="error-message">{error}</p>}
    </section>
  );
};

export default UploadBox;