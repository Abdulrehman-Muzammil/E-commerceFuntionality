import { useEffect } from "react";
import { Link } from "react-router-dom";
import CartIcon from "../src/assets/cart-icon.svg";
import { useDispatch, useSelector } from "../src/react-redux";
import {UploadAllProduct,} from "../src/store/productsReducer";
import {UploadAllCartProducts,} from "../src/store/cartReducer";

export default function Header() {
  let dispatch = useDispatch();
  useEffect(() => {
    dispatch(UploadAllProduct())
    dispatch(UploadAllCartProducts())
  }, []);
  let CartItem = useSelector((state) => state.cartItems.list || []);

  return (
    <header>
      <div className="header-contents">
        <h1>
          <Link to="/">Shopee</Link>
        </h1>
        <Link className="cart-icon" to="/cart">
          <img src={CartIcon} alt="cart-icon" />
          <div className="cart-items-count">{CartItem.length}</div>
        </Link>
      </div>
    </header>
  );
}