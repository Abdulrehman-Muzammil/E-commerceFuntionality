import { createAsyncThunk, createSelector, createSlice } from "@reduxjs/toolkit";
import { useEffect } from "react";

// import { produce } from "immer";
// Action Types
// const CART_ADD_ITEM = "cart/addItem";
// const CART_REMOVE_ITEM = "cart/removeItem";
// const CART_ITEM_INCREASE_QUANTITY = "cart/increaseItemQuantity";
// const CART_ITEM_DECREASE_QUANTITY = "cart/decreaseItemQuantity";
// Action Creators
// export function addCartItem(productData, quantity) {
//   return { type: CART_ADD_ITEM, payload: { ...productData, quantity } };
// }

// export function removeCartItem(productData) {
//   return { type: CART_REMOVE_ITEM, payload: { ...productData } };
// }

// export function decreaseCartItemQuantity(productData) {
//   return {
//     type: CART_ITEM_DECREASE_QUANTITY,
//     payload: { ...productData },
//   };
// }

// export function increaseCartItemQuantity(productData) {
//   return {
//     type: CART_ITEM_INCREASE_QUANTITY,
//     payload: { ...productData },
//   };
// }

// // Reducer
// export default function cartReducer(orignalState = [], action) {
//   return produce(orignalState, (state) => {
//     const ExistingIdx = state.findIndex((item) => item.id == action.payload.id);
//     switch (action.type) {
//       case CART_ADD_ITEM:
//         if (ExistingIdx !== -1) {
//           state[ExistingIdx].quantity += 1;
//            break;
//          }
//         state.push({ ...action.payload, quantity: 1 });
//            break;
//       case CART_REMOVE_ITEM:
//         state.splice(ExistingIdx, 1);
//            break;
//       case CART_ITEM_INCREASE_QUANTITY:
//         state[ExistingIdx].quantity += 1;
//           break;
//       case CART_ITEM_DECREASE_QUANTITY:
//         state[ExistingIdx].quantity -= 1;
//         if (state[ExistingIdx].quantity === 0) {
//           state.splice(ExistingIdx, 1);
//         }
//           break;
//     }
//     return state;
//   });
// }
export const UploadAllCartProducts=createAsyncThunk('cart/fetchCartItems',async()=>
{
  try {
    const response=await fetch('https://fakestoreapi.com/carts/5')
    const data = await response.json();
    return data?.products
  } catch (error) {
    throw error
  }
})
  // it is simple function which is used for find Existing Index of state item 
function ExistingItemIdx(state, action) {
  return state.list?.findIndex((item) => item.id == action.payload.id);
}
// It is Creating Slice
const Slice = createSlice({
  name: "cart",
  initialState: {
    list: [],
    isLoading: true,
    isError: null,
  },
  reducers: {
    // ACTION CREATORS
    // IsLoading(state) {
    //   state.isLoading = true;
    // },
    // IsError(state, action) {
    //   state.isLoading = false;
    //   state.isError = action.payload || "ERROR ARE FAILED API HAS FAILED";
    // },
    // UpdateAllCartProducts(state, action) {
    //   state.isLoading = false;
    //   state.list = action.payload;
    // },
    addCartItem(state, action) {
      const ExistingIdx = ExistingItemIdx(state, action);
      if (ExistingIdx !== -1 && state.list !== undefined) {
        state.list[ExistingIdx].quantity += 1;
      } else {
        state.list?.push({ ...action.payload, quantity: 1 });
      }
    },
    removeCartItem(state, action) {
      const ExistingIdx = ExistingItemIdx(state, action);
      state.list.splice(ExistingIdx, 1);
    },
    decreaseCartItemQuantity(state, action) {
      const ExistingIdx = ExistingItemIdx(state, action);
      if (ExistingIdx === -1) return;
      if (state.list[ExistingIdx].quantity === 1) {
        state.list.splice(ExistingIdx, 1);
      } else {
        state.list[ExistingIdx].quantity -= 1;
      }
    },
    increaseCartItemQuantity(state, action) {
      const ExistingIdx = ExistingItemIdx(state, action);
      state.list[ExistingIdx].quantity += 1;
    },
  },
  extraReducers:(builder)=>{
   builder.addCase(UploadAllCartProducts.pending,(state)=>
  {
      state.isLoading = true;
  }).addCase(UploadAllCartProducts.fulfilled,(state,action)=>
  {
    state.isLoading = false;
    state.list = action.payload;
  }).addCase(UploadAllCartProducts.rejected,(state,action)=>
  {
    state.isLoading = false;
   state.isError = action.payload || "ERROR ARE FAILED API HAS FAILED";
  })
  
  }
});

export const cartLoading = (state) => state.cartItems.isLoading;
export const cartError = (state) => state.cartItems.isError;
const cartItems = ({ products, cartItems }) => {
  return cartItems.list
    .map(({ id, quantity }) => {
      const cartProduct = products.list.find((product) => product.id === id);
      return { ...cartProduct, quantity };
    })
    .filter(({ title }) => title);
};

export const allCartItems = createSelector(cartItems, (state) => state);
// Action Creator
// const { IsLoading,IsError, UpdateAllCartProducts,}=Slice.actions;
// THUNK 
// export const UploadAllCartProducts=()=>(dispatch)=>
//     {
//     dispatch(IsLoading());
//     fetch(`https://fakestoreapi.com/carts/5`)
//       .then((res) => res.json())
//       .then((data) => {
//         dispatch(UpdateAllCartProducts(data.products));
//       })
//       .catch((err) => {
//         dispatch(IsError());
//       });
//     }

// Action Creator
export const {addCartItem, removeCartItem,decreaseCartItemQuantity,increaseCartItemQuantity,} = Slice.actions;
export default Slice.reducer;