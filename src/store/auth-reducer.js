import { createSlice } from "@reduxjs/toolkit";
const uid = localStorage.getItem("ExpenseUserId");
const initialAuth = {
  token: uid ? localStorage.getItem("ExpenseToken") : null,
  useremail: uid ? localStorage.getItem("ExpenseUserMail") : "",
  uid,
};
const authSlice = createSlice({
  name: "auth",
  initialState: initialAuth,
  reducers: {
    getExpenseToken(state, action) {
      state.token = action.payload;
      localStorage.setItem("ExpenseToken", action.payload);
    },
    removeExpenseToken(state) {
      state.token = null;
      state.uid = null;
      localStorage.removeItem("ExpenseToken");
      localStorage.removeItem("ExpenseUserId");
    },
    setUserEmail(state, action) {
      state.useremail = action.payload;
      localStorage.setItem("ExpenseUserMail", action.payload);
    },
    setUserId(state, action) {
      state.uid = action.payload;
      localStorage.setItem("ExpenseUserId", action.payload);
    },
    removeUserEmail(state) {
      state.useremail = "";
      localStorage.removeItem("ExpenseUserMail");
    },
  },
});
export const authAction = authSlice.actions;
export default authSlice.reducer;
