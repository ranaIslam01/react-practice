import React, { useState } from "react";

function Dropdown() {
  const [country, setCountry] = useState("");

  const countries = ["Bangladesh", "India", "Pakistan", "Nepal", "Bhutan"];

  return (
    <div className="text-2xl flex flex-col gap-4 p-6 border rounded-xl w-[400px] mx-auto mt-10">
      <h1 className="font-bold text-3xl">Select Country (Dropdown)</h1>

      {/* Dropdown */}
      <select
        onChange={(e) => setCountry(e.target.value)}
        className="border px-3 py-2 rounded-lg text-xl"
        value={country}
      >
        <option value="">-- Select a Country --</option>
        {countries.map((c) => (
          <option key={c} value={c}>
            {c}
          </option>
        ))}
      </select>

      {/* Display Selected Country */}
      <h2 className="mt-4">
        ✅ Selected Country: {country ? country : "None"}
      </h2>
    </div>
  );
}

export default Dropdown;
