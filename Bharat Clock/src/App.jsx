import React, { useState } from "react";

function App() {
  const now = new Date();
  let [date, setDate] = useState(0);
  let [time, setTime] = useState(0);

  setDate((date = now.toLocaleDateString()));
  setTime((time = now.toLocaleTimeString()));
  return (
    <div>
      <h1>Bharat Clock</h1>
      <p>This is the clock that shows the time in bharat at all times</p>
      <p>
        This is the current time <span>{date}</span> -<span>{time}</span>
      </p>
    </div>
  );
}

export default App;
