import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axiosInstance from "../pages/access/axiosInstance";
import {
  addUserToLocalStorage,
  getUserFromLocalStorage,
  removeUserFromLocalStorage,
} from "../utils/localStorage";
import { toast } from "react-toastify";
import axios from "axios";
const initialState = {
  isLoading: false,
  user: getUserFromLocalStorage(),
};
export const loginUser = createAsyncThunk(
  "user/loginUser",
  async (user, thunkApi) => {
    console.log(user);
    try {
      const result = await axios.post("http://192.168.0.154:8000/api/token", user, {
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
          "Custom-Header": "YourValue",
        },
      });
      console.log(result.data);
      return result.data;
    } catch (error) {
      return thunkApi.rejectWithValue(error);
    }
  }
);

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers:{
    logout: (state) => {
      state.user = null; // Clear user state
      localStorage.removeItem('user'); // Remove user from localStorage
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, { payload }) => {
        console.log('logged in')
        state.isLoading = false;
        state.user=payload
        addUserToLocalStorage(payload);
        // console.log(user)
        toast.success("Login User Toast from Redux and fulfilled");
      })
      .addCase(loginUser.rejected, (state, { payload }) => {
        state.isLoading = false;
        toast.error(payload, "Redux");
      });
  },
});
export const {logout} = userSlice.actions
export default userSlice.reducer;
