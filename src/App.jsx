import { useState } from "react";
import { skillList } from "./data";
import "./App.css";

function App() {
  const [index, setIndex] = useState(1); // starts at Work Ethic like your screenshot

  const nextSkill = () => {
    if (index < skillList.length - 1) {
      setIndex(index + 1);
    }
  };

  const prevSkill = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  const skill = skillList[index];

  return (
    <div className="container">
      <h1>10 Things that Require Zero Talent</h1>
      <h3>by Nash T. Gutierrez</h3>

      <img src={skill.url} alt={skill.alt} />

      <h2>{skill.thing}</h2>
      <p>{skill.detail}</p>

      <div className="buttons">
        <button onClick={prevSkill} disabled={index === 0}>
          BACK
        </button>
        <button onClick={nextSkill} disabled={index === skillList.length - 1}>
          NEXT
        </button>
      </div>
    </div>
  );
}

export default App;