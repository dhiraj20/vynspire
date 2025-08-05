import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  user: null,
};

const authSlice = createSlice({
  name: 'login',
  initialState,
  reducers: {
    setUser: (state, action) => ({
      ...state,
      userData: action.payload
    }),
  }
});

export const { setUser } = authSlice.actions;

export default authSlice.reducer;
