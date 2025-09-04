import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import API from "../api";
import type { User } from "../types";
import { encrypt, decrypt } from "../utils/crypto";

interface AuthState {
  user: User | null;
  token: string | null;
  loading: boolean;
  error?: string;
}

const initialState: AuthState = {
  user: null,
  token: null,
  loading: false,
};

export const registerUser = createAsyncThunk(
  "auth/register",
  async (payload: Omit<User, "id">) => {
    const body = { ...payload, password: encrypt(payload.password) };
    const res = await API.post("/users", body);
    return res.data as User;
  }
);

export const loginUser = createAsyncThunk(
  "auth/login",
  async ({ email, password }: { email: string; password: string }) => {
    const res = await API.get<User[]>(`/users?email=${encodeURIComponent(email)}`);
    const user = res.data[0];
    if (!user) throw new Error("Invalid credentials");
    const decrypted = decrypt(user.password);
    if (decrypted !== password) throw new Error("Invalid credentials");
    // simplistic token
    return { user, token: `token-${user.id}` };
  }
);

const slice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout(state) {
      state.user = null;
      state.token = null;
    },
    setUser(state, action: PayloadAction<User>) {
      state.user = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(registerUser.pending, (s) => { s.loading = true; s.error = undefined; })
      .addCase(registerUser.fulfilled, (s, action) => { s.loading = false; s.user = action.payload; s.token = `token-${action.payload.id}`; })
      .addCase(registerUser.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })
      .addCase(loginUser.pending, (s) => { s.loading = true; s.error = undefined; })
      .addCase(loginUser.fulfilled, (s, action) => { s.loading = false; s.user = action.payload.user; s.token = action.payload.token; })
      .addCase(loginUser.rejected, (s, a) => { s.loading = false; s.error = a.error.message; });
  },
});

export const { logout, setUser } = slice.actions;
export default slice.reducer;
