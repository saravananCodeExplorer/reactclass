import React from 'react';
import Child from './Child';



const Parent = () => {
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
  
  return (
    <div class='parent'>
 
   <h1>parent component</h1>

   {products.map((item,index)=>{

    return(
      <div class='child' style={{color:"white",backgroundColor:"blue"}}>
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
      
   <Child   products={products}/>     
    </div>
  )
}

export default Parent