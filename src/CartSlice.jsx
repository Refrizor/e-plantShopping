import { createSlice } from '@reduxjs/toolkit';

export const CartSlice = createSlice({
  name: 'cart',
  initialState: {
    items: [], // Initialize items as an empty array
  },
  reducers: {
    addItem: (state, action) => {
      const item = action.payload;
      const existingItem = state.items.find((plant) => plant.name === item.name);
      if(existingItem){
          existingItem.quantity += 1;
      }else{
          state.items.push({...item, quantity: 1});
      }
    },
    removeItem: (state, action) => {
        const {payload: name} = action;
        state.items = state.items.filter((plant) => plant.name !== name);
    },
    updateQuantity: (state, action) => {
        const { name,amount } = action.payload;

        const item = state.items.find((plant) => plant.name === name);
        if(item){
            item.quantity = amount;

            if(item.quantity < 1){
                item.quantity = 1;
            }
        }
    },
  },
});

export const { addItem, removeItem, updateQuantity } = CartSlice.actions;

export default CartSlice.reducer;
