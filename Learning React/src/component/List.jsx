import { people } from "../Data/data.js";
import { getImageUrl } from "../Utils";
function List() {
  const chemist = people.filter((person) => person.profession === "chemist");
  const other = people.filter((person) => person.profession !== "chemist");
  return (
    <article>
      <h1>Scientists</h1>
      <h2>Chemists</h2>
      <ul>
        {chemist.map((person) => (
          <li key={person.id}>
            {" "}
            <img src={getImageUrl(person)} alt={person.name} />
            <p>
              <b>{person.name}:</b>
              {" " + person.profession + " "}
              known for {person.accomplishment}
            </p>
          </li>
        ))}
      </ul>
      <h2>Else</h2>
      <ul>
        {other.map((person) => (
          <li key={person.id}>
            {" "}
            <img src={getImageUrl(person)} alt={person.name} />
            <p>
              <b>{person.name}</b>
              {" " + person.profession + " "}
              known for {person.accomplishment}
            </p>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default List;
