import React, { useEffect } from 'react'
import { useDispatch, useSelector } from '../src/react-redux'
import Product  from '../Component/Product'

const home = () => {
    let productsList=useSelector((state)=>state.products?.list)
    let isLoading=useSelector((state)=>state.products.loading)
    let isError=useSelector((state)=>state.products.error)

  return isLoading ? <h1 style={{textAlign:'center'}}>LOADING...</h1>:(
isError ? <h2 style={{textAlign:'center' ,color: "red" }}>{isError}</h2>:
    <div className='products-container'>
    
      {productsList.map(({ id,  title, price,   image, rating})=>
      {
          return  <Product key={id} id={id}  title={title} price={price}  imageUrl={image}  rating={rating.rate}></Product>
       
      })}
      </div>
    )
}

export default home
