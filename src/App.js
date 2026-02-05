import { Person, Student, Teacher } from "./models/Person";
import "./App.css";

function App() {
  const people = [
    new Person("Harry Potter", 18),
    new Student("Hermione Granger", 18, "Magic Theory"),
    new Student("Ron Weasley", 18, "Defence Against Dark Arts"),
    new Student("Draco Malfoy", 18, "Dark Magic Studies"),
    new Student("Luna Lovegood", 17, "Magical Creatures"),

    new Teacher("Albus Dumbledore", 115, "Transfiguration"),
    new Teacher("Severus Snape", 38, "Potions"),
    new Teacher("Minerva McGonagall", 70, "Transfiguration"),
    new Teacher("Rubeus Hagrid", 63, "Care of Magical Creatures"),

    new Person("Sirius Black", 36)
  ];

  return (
    <div className="container">
      <h1>Hogwarts Person Hierarchy</h1>

      {people.map((person, index) => (
        <div key={index} className="card">
          <h2>
            {person.name} ({person.getRole()})
          </h2>

          <p><strong>Age:</strong> {person.age}</p>
          <p><em>{person.introduce()}</em></p>

          {person.getDetails() && (
            <p><strong>{person.getDetails()}</strong></p>
          )}
        </div>
      ))}
    </div>
  );
}

export default App;
