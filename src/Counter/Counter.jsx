import React, { useState } from 'react'

const Counter = () => {
    const[count,setcount]= useState(0)
    function increment(){
        setcount(count+1)
    }
    function decrement(){
        setcount(count-1)
        if(count<=0)
            setcount(0)
    }
    function ret(){
        setcount(0)
    }
  return (
    <div>
      <h2>{count}</h2>
      <button onClick={increment}> Increase </button>
      <button onClick={decrement}>Decrease </button>
      <button onClick={ret}>Reset </button>
    </div>
  )
}

export default Counter
