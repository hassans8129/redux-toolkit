import { createSlice, nanoid } from "@reduxjs/toolkit";

const initialState = {
  todos: [{ id: 1, text: "Hello World!" }],
};

export const todoSlice = createSlice({
  name: "todos",
  initialState, // ----EVERY SLICE HAS ITS INITIAL STATE----
  reducers: {
    addTodo: (state, action) => {
      const todo = {
        id: nanoid(),
        text: action.payload.text,
      };
      const text = action.payload.text.trim();
      if (!text) {
        alert("Enter something, then try again!");
      } else state.todos.push(todo);
    },
    removeTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload);
    },
  },
});

export const { addTodo, removeTodo } = todoSlice.actions; // ----INDIVISUAL FUNCTIONALITY EXPORTED-----

export default todoSlice.reducer;
