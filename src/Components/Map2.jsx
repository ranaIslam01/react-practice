import React from 'react'

const Map2 = ({user}) => {
  return (
    <div className='flex flex-col justify-center items-center text-3xl gap-3 border p-10 m-20'>
      <h1 className=''>{user.id}</h1>
      <h1 className=''>{user.name}</h1>
      <h1 className=''>{user.age}</h1>
      <h1 className=''>{user.subject}</h1>
    </div>
  )
}

export default Map2
