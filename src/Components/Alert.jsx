import React, { useState } from "react";

function Alert() {
    function call (){
    alert("This is alert");
  }
  const [plus,setPlus] =useState (0);
  const [minus,setMinus] =useState (10);
  

  return (
    <div>
      <div className="box">
        <h1 className="text-4xl font-semibold font-serif">
          Event on function call
        </h1>
        <button
          onClick={call}
          className="btn"
        >
          Click me
        </button>
        <h1>Number Plus: {plus}</h1>
        <button className="btn" onClick={()=> setPlus(plus+1)}>Plus Number</button>
        <h1>Number Minus: {minus}</h1>
        <button className="btn" onClick={()=> setMinus(minus-1)}>Minus Number</button>
      </div>
    </div>
  );
}

export default Alert;
