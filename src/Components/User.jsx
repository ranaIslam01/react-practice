import React from 'react'

function User({data}) {
  
  return (
    <div className='box'>
      <h1>Props practice</h1>
      <h1>{data.name}</h1>
      <h1>Subject: {data.subject}</h1>
    </div>
  )
}

export default User
