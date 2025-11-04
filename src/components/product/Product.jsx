import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

export default function Product() {
  
    const [product,setProduct] = useState({});
    const {id} =  useParams();

    const getProduct = async ()=>{
        const response = await fetch(`${import.meta.env.VITE_BURL}/products/${id}`);
        const result = await response.json();
        setProduct(result);
    }
    useEffect( ()=>{
        getProduct();
    }, [] )

    if(product.length ==0) return <h2>loading...</h2>   
    
  return (
    <div className='container'>
      <h2>{product.title}</h2>
  
    </div>
  )
}

