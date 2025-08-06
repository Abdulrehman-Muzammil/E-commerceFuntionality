import React from 'react'
import { useDispatch } from '../src/react-redux'
import { decreaseCartItemQuantity, increaseCartItemQuantity, removeCartItem } from '../src/store/cartReducer'

export default function CartItem({id, title, rating, price, image, quantity }) {
  let Dispatch=useDispatch()
  return (
    <div className="cart-item-container">
      <div className="cart-item">
        <img src={image} alt={title} />
        <div>
          <h3>{title}</h3>
          <p>{rating} ★ ★ ★ ★</p>
        </div>
      </div>
      <div className="item-price">${price}</div>
      <div className="item-quantity">
        <button onClick={()=>Dispatch(decreaseCartItemQuantity({id }))}>-</button>
        <span>{quantity}</span>
        <button onClick={()=>Dispatch(increaseCartItemQuantity({id}))}>+</button>
      </div>
      <button onClick={()=>Dispatch(removeCartItem({id}))} className='Remove_btn'>Remove</button>

      <div className="item-total">${(quantity * price).toFixed(2)}</div>
    </div>
  )
}
