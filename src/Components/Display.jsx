import React, { useState } from 'react'
import Alert from './Alert';

function Display() {
  const [display,setDisplay] = useState (true);
  return (
    <div>
      <div className='box'>
        <h1>Display text hide and show</h1>
        {
          display?<h1>Rana Islam</h1>:null
        }
        <button onClick={() => setDisplay(!display)} className='btn'>Button</button>
      </div>
    </div>
  )
}

export default Display
