import { useState } from "react";

export default function Guestbook() {
  const [waves, setWaves] = useState<number>(0);
  const [name, setName] = useState<string>("");

  return (
    <div className="container">
      <h1>Guestbook</h1>
      <p style={{ marginBottom: "1.25rem" }}>
        Leave a wave and sign your name before you go!
      </p>

      <div className="card">
        <h3>Wave Counter</h3>
        <p style={{ margin: "0.5rem 0 1rem" }}>Click the button below to say hi!</p>
        <button className="btn" onClick={() => setWaves(waves + 1)}>
          👋 Wave ({waves})
        </button>
      </div>

      <div className="card">
        <h3>Name Greeting</h3>
        <input
          type="text"
          className="input"
          placeholder="Enter your name..."
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p style={{ fontSize: "1.15rem", fontWeight: "bold" }}>
          {name.trim()
            ? `Hi, ${name}! Thanks for visiting 👋`
            : "Hi, Guest! Thanks for visiting 👋"}
        </p>
      </div>
    </div>
  );
}