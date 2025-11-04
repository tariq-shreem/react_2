import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

export default function Products() {
    const [products, setProducts] = useState([]);
     const getProducts = async()=>{
        const response = await fetch(`${import.meta.env.VITE_BURL}/products`);
        const result =await  response.json();
            setProducts(result.products);
     }
     useEffect( ()=>{
        getProducts();
     } , [] )
     if(products.length == 0) return <h2>loading...</h2>
  return (
    <div className='container'>
        <h2>Products</h2>
        <div className='row'>
            {products.map(product=> 
                <div className='col-md-4' key={product.id}>
                    <div className='product'>
                        <img src={product.thumbnail} />
                        <h2>{product.title}</h2>
                        <Link to={`/product/${product.id}`} className='btn btn-outline-primary'>Details</Link>
                    </div>
                </div>
             )}
        </div>
        </div>
  )
}
