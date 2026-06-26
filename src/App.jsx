import { useState } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import UploadBox from "./components/UploadBox";
import Tabs from "./components/Tabs";
import Summary from "./components/Summary";
import Flashcards from "./components/Flashcards";
import Notes from "./components/Notes";
import Quiz from "./components/Quiz";
import Loader from "./components/Loader";

import { generateStudyMaterial } from "./services/api";

function App() {
  const [file, setFile] = useState(null);

  const [loading, setLoading] = useState(false);

  const [error, setError] = useState("");

  const [studyData, setStudyData] = useState(null);

  const [activeTab, setActiveTab] = useState("Summary");

  const handleGenerate = async (e) => {
    e.preventDefault();

    if (!file) {
      setError("Please select a PDF first.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      const response = await generateStudyMaterial(file);

      setStudyData(response.data);
    } catch (err) {
      console.log(err);

      setError(
        err.response?.data?.message ||
          "Something went wrong while generating study material."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="app">

      <Navbar />

      <div className="container">

        <UploadBox
          file={file}
          setFile={setFile}
          handleGenerate={handleGenerate}
          loading={loading}
          error={error}
        />

        {loading && <Loader />}

        {!loading && studyData && (
          <>

            <Tabs
              activeTab={activeTab}
              setActiveTab={setActiveTab}
            />

            {activeTab === "Summary" && (
              <Summary data={studyData} />
            )}

            {activeTab === "Flashcards" && (
              <Flashcards
                flashcards={studyData.flashcards}
              />
            )}

            {activeTab === "Notes" && (
              <Notes
                notes={studyData.noteCards}
              />
            )}

            {activeTab === "Quiz" && (
              <Quiz
                quiz={studyData.quiz}
              />
            )}

          </>
        )}

      </div>

    </div>
  );
}

export default App;