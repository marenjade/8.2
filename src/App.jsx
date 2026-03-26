import { useState } from "react";
import "./App.css";
import Animal from "./Animal";

function App() {
  const [headline, setHeadline] = useState("Maren's List of Animals");

  const [animals, setAnimals] = useState([
    "Llama",
    "Alpaca",
    "Cat",
    "Rabbit",
    "Fox",
    "Otter"
  ]);

  function updateHeadline(text) {
    setHeadline(text);
  }

  function deleteAnimal(animalName) {
    const updatedAnimals = animals.filter((animal) => animal !== animalName);
    setAnimals(updatedAnimals);
  }

  return (
    <div className="container">
      <h1>{headline}</h1>

      <div className="animal-list">
        {animals.map((animal, index) => (
          <Animal
            key={index}
            name={animal}
            updateHeadline={updateHeadline}
            deleteAnimal={deleteAnimal}
          />
        ))}
      </div>
    </div>
  );
}

export default App;