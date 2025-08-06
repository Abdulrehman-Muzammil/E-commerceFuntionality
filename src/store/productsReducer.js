import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const UploadAllProduct=createAsyncThunk('product/fetchHomeProduct',async()=>
{
  try {
    const res=await fetch('https://fakestoreapi.com/products')
    return res.json()
  } catch (error) {
    throw error
  }

}) 
const Slice = createSlice({
  name: "product",
  initialState: {
    loading:true,
    error: null,
    list:[],
},
  reducers: {
    // ACTION CREATORS
    // FetchProduct(state){
    // state.loading=true;
    // }, 
    // FetchProductError(state,action){
    // state.loading=false;
    // state.error=action.payload || "ERROR ARE FAILED API HAS FAILED"
    // },
    // updateAllProducts(state, action) {
    //  state.loading=false;
    //   state.list= action.payload;
    // },
  },
  extraReducers:(builder)=>
  {
    builder.addCase(UploadAllProduct.pending,(state)=>
    {
    state.loading=true;
    }).addCase(UploadAllProduct.fulfilled,(state,action)=>
    {
      state.loading=false;
      state.list= action.payload;
    }).addCase(UploadAllProduct.rejected,(state,action)=>
    {
state.loading=false;
    state.error=action.payload || "ERROR ARE FAILED API HAS FAILED"
    })
  }
});

// Action Creator
//  const {updateAllProducts,FetchProduct,FetchProductError}=Slice.actions;
// THUNK 
// export const UploadAllProduct=()=>(dispatch)=>
//     {
//     dispatch(FetchProduct());
//     fetch(`https://fakestoreapi.com/products`)
//       .then((res) => res.json())
//       .then((data) => {
//         dispatch(updateAllProducts(data));
//       })
//       .catch((err) => {
//         dispatch(FetchProductError());
//       });
//     }
export default Slice.reducer