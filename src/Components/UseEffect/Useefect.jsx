// import React from 'react';
// import { useEffect ,useState} from 'react';


// // step 1, 2,3
// const Useefect = () => {
//   const [count,setCount] = useState(0);

//   const [changevalue,setChangevalue] = useState(100);

//  useEffect(()=>{
//   console.log("render")
//  },[])
//  function clickedMe (){
//   setCount(count+10);
// }

//   function clickMe(){
//     setCount(count-10)
//   }
 


//   // step1 without dependencies
//   // useEffect(()=>{
//   //   document.title=`${changevalue} new Title`;
//   // })

//   // // step2 with dependencies
//   // useEffect(()=>{

//   //   document.title=`${changevalue} new Title`;
//   // },[])

//   // step3 with using variable in dependencies
//   useEffect(()=>{
//     document.title=`${changevalue} new Title`;
//   },[changevalue])




//   return (
//     <div>
//       <h2>The value is:{count}</h2>
//       <button onClick={clickedMe}>ADD</button>
//       <button onClick={clickMe}>SUB</button>
//       <hr></hr>

//        <h2>The value is:{changevalue}</h2>
//       <button onClick={()=>setChangevalue(changevalue+100)}>Clicked</button>  

//     </div>
//   )
// }

// export default Useefect;