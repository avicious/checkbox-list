import { useState } from "react";

const LIST_DATA = [
  { id: "1", value: "JavaScript" },
  { id: "2", value: "Python" },
  { id: "3", value: "Java" },
  { id: "4", value: "Kotlin" },
  { id: "5", value: "Dart" },
  { id: "6", value: "C#" },
];

const App = () => {
  const [checkedList, setCheckedList] = useState([]);

  const handleSelect = (event) => {
    const { value, checked } = event.target;

    setCheckedList((prev) =>
      checked ? [...prev, value] : prev.filter((item) => item !== value),
    );
  };

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <p className="title">Select Programming Language</p>
        </div>

        <div className="list-container">
          <label>You Selected:</label>
          {checkedList.map((item, index) => (
            <div key={index} className="chip">
              <p className="chip-label">{item}</p>
            </div>
          ))}
        </div>

        <div className="card-body">
          {LIST_DATA.map((item) => (
            <div key={item.id} className="checkbox-container">
              <input
                type="checkbox"
                name="languages"
                id={item.id}
                value={item.value}
                checked={checkedList.includes(item.value)}
                onChange={handleSelect}
              />
              <label htmlFor={item.id}>{item.value}</label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default App;
