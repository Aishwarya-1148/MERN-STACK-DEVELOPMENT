import React, { useState } from 'react'

function StateMang() {

  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(count + 1)
  }

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1)
    }
  }

  return (
    <div>
      <h1> This is state MAnagement example in React.JS </h1>
      <h1>the Count is : = {count}</h1>
      <button className='me-3 btn btn-success' onClick={increment}>+ </button>
      <button className=' btn btn-success' onClick={decrement}>- </button>

    </div>
  )
}

export default StateMang
