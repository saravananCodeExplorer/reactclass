import React from 'react'
import { useState } from 'react';

const State = () => {
   const [count,setCount]=useState(0);

   const [userinput,setUserinput] = useState(" ")
// let count = 0;
 
 const Add = () =>{
   setCount(count+10)
   console.log(count)
 }

  const Sub = () =>{
   setCount(count-10)
   console.log(count)
 }
  return (
    <div>
        <h1>The count value:{count}</h1>
        <button onClick={Add}>add</button>
          <button onClick={Sub}>Sub</button>
          <button onClick={()=>setCount(count*10)}>Multi</button>

<br /><br />
{/* Onchange */}
          <input type="text" 
          onChange={(e)=>setUserinput(e.target.value)}
          placeholder='Type anything'/>

          <p>You Enter the value is :{userinput}</p>
    </div>
  )
}

export default State