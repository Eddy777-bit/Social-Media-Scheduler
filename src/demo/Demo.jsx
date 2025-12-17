import React, { useState } from 'react'

const Demo = () =>{
    // let player ="virat";
    let[state,setState] = useState("virat");
    // function changename  () {         
    //     setState("rohit")
    // }
    function newname() {
        setState("Sailish")
    }
    return(
        <div> 
            <h1>{state}</h1>
            <button onClick={newname}> change name </button>
        </div>
    )
}
export default Demo