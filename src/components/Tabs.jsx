const Tabs = ({ activeTab, setActiveTab }) => {
  const tabs = ["Summary", "Flashcards", "Notes", "Quiz"];

  return (
    <div className="tabs">
      {tabs.map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={activeTab === tab ? "active-tab" : ""}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default Tabs;