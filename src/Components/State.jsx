import React, { useState } from 'react'

function State() {
  const [count, setCount] = useState(0);
  return (
    <div>
      <>
      <div className='box'>
        <h1>Display Count number</h1>
        <h1>Number:{count}</h1>
          {
            count === 0? <h1>Condition 0</h1>: null
          }
          {
            count === 1? <h1>Condition 1</h1>: null
          }
          {
            count === 2? <h1>Condition 2</h1>: null
          }
          {
            count === 3? <h1>Condition 3</h1>: null
          }
          {
            count >= 4 && count <=5?<h1>Beggest number</h1>: null
          }
          {
            count >= 10?<h1>Big beggest</h1>: null
          }
      <button className='btn' onClick={()=> setCount(count+1)}>Count Number</button>
      </div>
      </>
    </div>
  )
}

export default State
