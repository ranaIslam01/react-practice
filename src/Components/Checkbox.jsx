import React, { useState } from "react";

function Checkbox() {
  const [skills, setSkills] = useState([]);

  const handleSkills = (event) => {
    if (event.target.checked) {
      // Add skill
      setSkills([...skills, event.target.value]);
    } else {
      // Remove skill
      setSkills(skills.filter((item) => item !== event.target.value));
    }
  };

  // সব skills list
  const skillOptions = ["JAVA", "PHP", "C++", "PYTHON","JAVASCRIPT"];

  return (
    <div className="text-4xl mx-10 justify-center items-center flex flex-col gap-10 border rounded-2xl p-10 mt-10">
      <h1 className="font-bold">Checkbox</h1>

      {/* map দিয়ে checkbox তৈরি */}
      {skillOptions.map((skill) => (
        <div key={skill}>
          <input
            onChange={handleSkills}
            className="w-6 h-6 mr-2 cursor-pointer"
            type="checkbox"
            id={skill}
            value={skill}
          />
          <label className="cursor-pointer" htmlFor={skill}>
            {skill}
          </label>
        </div>
      ))}

      {/* Selected Skills দেখানো */}
      <h2 className="mt-4 text-4xl">
        ✅ Selected: {skills.length > 0 ? skills.join(", ") : "None"}
      </h2>
    </div>
  );
}

export default Checkbox;
