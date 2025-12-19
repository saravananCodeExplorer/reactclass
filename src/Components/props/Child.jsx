import React from 'react'

const Child = ({products}) => {
      const styles={
        backgroundColor:"red",
        color:"white"
    }
  return (
    <div style={styles}>
             
             {products.map(product=>(
            
               <div>
                <li key={product.id}>ID:{product.id}</li>
                  <h3>Name:{product.name}</h3>
                   <p>Price₹{product.price}</p>
                   <p>Category:{product.category}</p>
                  <p>{product.inStock ? "In Stock" : "Out of Stock"}</p>
               </div>


             ))}
  
    </div>
  )
}

export default Child