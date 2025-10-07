import React from 'react'

function Map() {
  const userData = [
    {
      name: 'Rana Islam',
      age: 20,
      id:1,
      subject:'Computer'
    },
    {
      name: 'Rakib Islam',
      age: 19,
      id:2,
      subject:'Machanicel'
    },
    {
      name: 'Ruhul Islam',
      age: 22,
      id:3,
      subject:'Sivil'
    },
    {
      name: 'Ronir Islam',
      age: 25,
      id:4,
      subject:'RAC'
    },
    {
      name: 'Sonjit Islam',
      age: 24,
      id:5,
      subject:'textile'
    },
      {
      name: 'Ruhul Islam',
      age: 19,
      id:6,
      subject:'Sivil'
    },
  ]
  return (
    <div className='box'>
      <table>
        <thead>
          <tr>
            <td>Id</td>
            <td>Name</td>
            <td>Age</td>
            <td>Subject</td>
          </tr>
        </thead>
        <tbody>
          {
            userData.map((user) => (
             <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.age}</td>
                <td>{user.subject}</td>
             </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  )
}

export default Map
