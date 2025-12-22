import { useEffect, useState } from "react"

const Usedemo = () => {
       const [count,setCount]=useState(0);
        const [userinput,setUserinput] = useState(" ")
 const Add = () =>{
   setCount(count+10)
   console.log(count)

 }
    

  const Sub = () =>{
   setCount(count-10)
   console.log(count)
 }
 /////////////////////////////


//  step1 
 useEffect(()=>{
    console.log("Rendering")
 })

//  step2
useEffect(()=>{
    document.title =`The count is :${count}`
    
},[count])
  

  return (
    <div>
        <h1>The count value:{count}</h1>
        <button onClick={Add}>add</button>
          <button onClick={Sub}>Sub</button>
          <button onClick={()=>setCount(0)}>Reset</button>


          <hr />
          {/* Onchange */}
          <input type="text" 
          onChange={(e)=>setUserinput(e.target.value)}
          placeholder='Type anything'/>

          <p>You Enter the value is :{userinput}</p>
          
    </div>
  )
}

export default Usedemo