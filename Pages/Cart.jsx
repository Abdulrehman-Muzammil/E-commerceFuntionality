import React, { useEffect } from 'react'
import CartItem from '../Component/CartItem'
import { useSelector } from '../src/react-redux'
import { allCartItems, cartError, cartLoading } from '../src/store/cartReducer'

export default function Cart() {

  const cartItems = useSelector(allCartItems)
  let TotalPrice = cartItems?.reduce((accum, curr) => accum + curr.price * curr.quantity, 0);
   TotalPrice = Math.floor(TotalPrice * 100) / 100;
let Isloading=useSelector(cartError);
let IsError=useSelector(cartLoading);
  return (
 <>
 {Isloading ? <h1 className='empty_heading'>LOADING...</h1> :(
  IsError ? <h1 style={{textAlign:'center'}}>{IsError}</h1> :(
   <div className="cart-container">
      <h2>Items in Your Cart</h2>
      <div className="cart-items-container">
        <div className="cart-header cart-item-container">
          <div className="cart-item">Item</div>
          <div className="item-price">Price</div>
          <div className="quantity">Quantity</div>
          <div className="">Remove Item</div>  
          <div className="total">Total</div>
        </div>
        {cartItems?.map(({ id, title, rating, price, image, quantity }) => (
        
          <CartItem
            id={id}
            key={id}
            title={title}
            price={price}
            quantity={quantity}
            image={image}
            // rating={rating.rate}
          />
        ))}
        <div className="cart-header cart-item-container">
          <div></div>
          <div></div>
          <div></div>
          <div></div>
          <div className="total">${TotalPrice}</div>
        </div>
      </div>
    </div>
  ))}
 </>
   
  )
}
