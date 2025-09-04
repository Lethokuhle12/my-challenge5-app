// src/store/listsSlice.ts
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import API from "../api";
import type { ShoppingList } from "../types";

interface ListsState {
  items: ShoppingList[];
  loading: boolean;
  error?: string;
}

const initialState: ListsState = { items: [], loading: false };

export const fetchLists = createAsyncThunk("lists/fetch", async (ownerId: string) => {
  const res = await API.get<ShoppingList[]>(`/lists?ownerId=${ownerId}`);
  return res.data;
});

export const addList = createAsyncThunk("lists/add", async (payload: Partial<ShoppingList>) => {
  const res = await API.post("/lists", payload);
  return res.data as ShoppingList;
});

export const updateList = createAsyncThunk("lists/update", async (payload: ShoppingList) => {
  const res = await API.put(`/lists/${payload.id}`, payload);
  return res.data as ShoppingList;
});

export const deleteList = createAsyncThunk("lists/delete", async (id: string) => {
  await API.delete(`/lists/${id}`);
  return id;
});

const slice = createSlice({
  name: "lists",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchLists.pending, (s) => { s.loading = true; })
      .addCase(fetchLists.fulfilled, (s, a) => { s.loading = false; s.items = a.payload; })
      .addCase(fetchLists.rejected, (s, a) => { s.loading = false; s.error = a.error.message; })

      .addCase(addList.fulfilled, (s, a) => { s.items.push(a.payload); })
      .addCase(updateList.fulfilled, (s, a) => { s.items = s.items.map(i => i.id === a.payload.id ? a.payload : i); })
      .addCase(deleteList.fulfilled, (s, a) => { s.items = s.items.filter(i => i.id !== a.payload); });
  }
});

export default slice.reducer;
