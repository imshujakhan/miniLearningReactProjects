import React, { useState } from "react";

function Greeting() {
  const [send, setSend] = useState(false);
  const [message, setMessage] = useState("");
  if (send) {
    return <h1>thank you!</h1>;
  }

  return (
    <div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          alert(`sending ${message}`);
          setSend(true);
        }}
      >
        <textarea
          placeholder="Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        <button type="submit">Send</button>
      </form>
    </div>
  );
}

export default Greeting;
