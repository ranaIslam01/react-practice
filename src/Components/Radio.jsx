import React, { useState } from "react";

function Radio() {
  const [country, setCountry] = useState("");

  const countries = ["Bangladesh", "India", "Pakistan", "Nepal", "Bhutan"];

  return (
    <div className="box">
      <div className="text-4xl flex flex-col gap-4 p-6 border rounded-xl w-[400px] mx-auto mt-10">
        <h1 className="font-bold text-3xl">Select Country (Radio)</h1>

        {/* Radio Buttons */}
        {countries.map((c) => (
          <label key={c} className="cursor-pointer flex items-center gap-2">
            <input
              type="radio"
              name="country"
              value={c}
              onChange={(e) => setCountry(e.target.value)}
              className="w-5 h-5 cursor-pointer"
            />
            {c}
          </label>
        ))}

        {/* Display Selected Country */}
        <h2 className="mt-4">
          ✅ Selected Country: {country || "None"}
        </h2>
      </div>
    </div>
  );
}

export default Radio;
