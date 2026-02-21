import { useState } from "react";

function Input() {
  let [firstName, setFirstName] = useState("");
  let [lastName, setLastName] = useState("");

  function handleFirstName(e) {
    setFirstName(e.target.value);
  }
  function handleLastName(e) {
    setLastName(e.target.value);
  }

  function handleReset() {
    setFirstName("");
    setLastName("");
  }
  return (
    <>
      <form action="" onSubmit={(e) => e.preventDefault()}>
        <input
          type="text"
          placeholder="FirstName"
          onChange={handleFirstName}
          value={firstName}
        />
        <input
          type="text"
          placeholder="LastName"
          onChange={handleLastName}
          value={lastName}
        />
        {firstName} {lastName}
        <button onClick={handleReset}>Reset</button>
      </form>
    </>
  );
}

export default Input;
