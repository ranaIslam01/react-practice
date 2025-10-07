import React, { useState } from "react";

function Input() {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // page reload বন্ধ করবে
    setMessage("✅ Submit Successful!");
    // সব ফিল্ড clear করে দিবে
    setName("");
    setPassword("");
    setEmail("");
  };

  const handleClear = () => {
    setName("");
    setPassword("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="box">
      <h1>Input Field</h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <input
          onChange={(event) => setName(event.target.value)}
          value={name}
          className="border rounded-2xl outline-indigo-400 text-blue-700 px-3 py-1"
          type="text"
          placeholder="Enter name"
        />
        <input
          onChange={(event) => setPassword(event.target.value)}
          value={password}
          className="border rounded-2xl outline-indigo-400 text-blue-700 px-3 py-1"
          type="password"
          placeholder="Enter Password"
        />
        <input
          onChange={(event) => setEmail(event.target.value)}
          value={email}
          className="border rounded-2xl outline-indigo-400 text-blue-700 px-3 py-1"
          type="email"
          placeholder="Enter Email"
        />

        <div className="flex gap-3 mt-2">
          <button type="button" onClick={handleClear} className="btn">
            Clear
          </button>
          <button type="submit" className="btn">
            Submit
          </button>
        </div>
      </form>

      {message && <p className="text-green-600 font-bold mt-3">{message}</p>}
    </div>
  );
}

export default Input;
