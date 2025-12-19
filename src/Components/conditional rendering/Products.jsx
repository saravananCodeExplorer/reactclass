import React from 'react';
import { useState } from 'react';



const ProductsCompo = () => {

    const [show ,setShow] =useState(true)
 const products = [
  {
    id: 1,
    name: "Laptop",
    price: 55000,
    category: "Electronics",
    inStock: true
  },
  {
    id: 2,
    name: "Mobile Phone",
    price: 25000,
    category: "Electronics",
    inStock: false
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    category: "Accessories",
    inStock: true
  },
  {
    id: 4,
    name: "Keyboard",
    price: 1500,
    category: "Accessories",
    inStock: true
  }
];


console.log(products)


const parent = {
    display:"flex",
    justifyContent:"space-around",
    alignItems:"center"
}
  
  return (
    <div class="main">
           <h1>Products</h1>
   <button onClick={()=>setShow(!show)}>

    {show ? "Hide":"Show"}
   </button>
    <div class='parent' style={parent}>
 



   {show && products.map((item,index)=>{

    return(
          
      <div class='child' 
      style={{color:"white",backgroundColor:"blue",
      marginTop:"50px",width:"400px",border:"12px solid white"}}>
         <strong key={index}> Index:{index} <br />
         ID:{item.id} 
         </strong>
         <h1>{item.name}</h1>
         <p>Price$:{item.price}</p>
            <p>{item.category}</p>
            <h3>{item.inStock ? "Available":"Not Availabe"}</h3>
      </div>
    )
   })}
      
    
    </div>

    </div>
  )
}

export default ProductsCompo