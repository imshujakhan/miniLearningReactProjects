import React, { useState, useEffect, useMemo, useCallback } from "react";

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // 1️⃣ Fetch users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.log("Error:", err));
  }, []);

  // 2️⃣ Filter users by search input
  const filteredUsers = useMemo(() => {
    return users.filter((user) =>
      user.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [users, search]);

  // 3️⃣ Count total letters in filtered users' names
  const totalNameLetters = useMemo(() => {
    return filteredUsers.reduce((acc, user) => acc + user.name.length, 0);
  }, [filteredUsers]);

  // 4️⃣ Callback for search input
  const handleSearch = useCallback((e) => {
    setSearch(e.target.value);
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h2>Users Dashboard</h2>

      <input
        type="text"
        placeholder="Search users..."
        value={search}
        onChange={handleSearch}
        style={{ padding: "5px", marginBottom: "10px" }}
      />

      <h4>Total Users: {filteredUsers.length}</h4>
      <h4>Total Letters in Names: {totalNameLetters}</h4>

      <ul>
        {filteredUsers.map((user) => (
          <li key={user.id}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Dashboard;
