import React, { useState, useEffect, useCallback, useMemo } from "react";
import axios from "axios";

// -------------------- DEBOUNCE FUNCTION --------------------
function debounce(fn, delay) {
  let timer;
  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

// -------------------- MAIN APP --------------------
function App() {
  // ---------- FORM STATE ----------
  const [name, setName] = useState("");
  const [color, setColor] = useState("");

  // ---------- API STATE ----------
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // ---------- ERROR STATE ----------
  const [error, setError] = useState("");

  // ---------------- FETCH API ----------------
  const fetchUsers = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError("Error while fetching data");
    }
  };

  // ---------------- AXIOS API ----------------
  const fetchUsersByAxios = async () => {
    try {
      const res = await axios.get("https://jsonplaceholder.typicode.com/users");
      setUsers(res.data);
    } catch (err) {
      setError("Axios error");
    }
  };

  // ---------------- DEBOUNCED SEARCH ----------------
  const handleSearch = useCallback(
    debounce((value) => {
      setSearch(value);
    }, 500),
    []
  );

  // ---------------- FILTER USERS ----------------
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  // ---------------- BACKGROUND COLOR ----------------
  const applyColor = () => {
    document.body.style.background = color;
  };

  // ---------------- FORM SUBMIT ----------------
  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Form submitted with name: ${name}`);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>React Interview Project</h2>

      {/* ------------ FORM HANDLING ------------ */}
      <form onSubmit={handleSubmit}>
        <input
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">Submit</button>
      </form>

      {/* ------------ BACKGROUND COLOR ------------ */}
      <input
        placeholder="Enter color"
        onChange={(e) => setColor(e.target.value)}
      />
      <button onClick={applyColor}>Change Background</button>

      <br />
      <br />

      {/* ------------ SEARCH ------------ */}
      <input
        placeholder="Search user"
        onChange={(e) => handleSearch(e.target.value)}
      />

      <br />
      <br />

      {/* ------------ API BUTTONS ------------ */}
      <button onClick={fetchUsers}>Fetch (Fetch API)</button>
      <button onClick={fetchUsersByAxios}>Fetch (Axios)</button>

      <p style={{ color: "red" }}>{error}</p>

      {/* ------------ USER LIST ------------ */}
      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      {/* ------------ MAP FILTER REDUCE DEMO ------------ */}
      <MapFilterReduce />
    </div>
  );
}

// ---------------- MAP FILTER REDUCE COMPONENT ----------------
function MapFilterReduce() {
  const numbers = [1, 2, 3, 4, 5];

  const doubled = numbers.map((n) => n * 2);
  const evenNumbers = numbers.filter((n) => n % 2 === 0);
  const sum = numbers.reduce((total, n) => total + n, 0);

  return (
    <>
      <h3>Map Filter Reduce Example</h3>
      <p>Doubled: {doubled.join(", ")}</p>
      <p>Even Numbers: {evenNumbers.join(", ")}</p>
      <p>Sum: {sum}</p>
    </>
  );
}

export default App;
