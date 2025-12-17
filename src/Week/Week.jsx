import React, { useState } from 'react'

const Week = () => {
    const[day, setday]= useState("Monday")
    function changeday(){
        setday("Tuesday")
    }
  return (

    <div>
      <h1>{day}</h1>
      <button onClick={changeday}>Change day</button>
    </div>
  )
}

export default Week
