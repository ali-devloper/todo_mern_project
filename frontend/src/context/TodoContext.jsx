import { createContext, useContext, useEffect, useState } from "react";

const TodoContext = createContext();

export const useTodo = () => useContext(TodoContext);

export const TodoProvider = ({ children }) => {
  const [todos, setTodos] = useState([]);
  const [editingTodo, setEditingTodo] = useState(null);
  const [editedText, setEditedText] = useState("");
  

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      let response = await fetch("/api/todos");
      response = await response.json();
      setTodos(response);
    } catch (error) {
      console.log("Error Fetching todos:", error);
    }
  };

  const addTodo = async (text) => {
    if (!text.trim()) 
      {
        return;
      }
    try {
      let response = await fetch("/api/todos", {
        method: "POST",
        body: JSON.stringify({ text }),
        headers: { "Content-Type": "application/json" },
      });
      response = await response.json();
      setTodos((prev) => [...prev, response]);
    } catch (error) {
      console.log("Error adding todo:", error);
    }
  };
  
  const updateTodo = async (id, text) => {
    if (!text.trim()) {
      alert("Enter something!");
      return;
    }
    try {
      let response = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ text }),
        headers: { "Content-Type": "application/json" },
      });
      response = await response.json();
      setTodos((prev) =>
        prev.map((todo) => (todo._id === id ? response : todo))
      );
      setEditingTodo(null);
    } catch (error) {
      console.log("Error updating todo:", error);
    }
  };

  const toggleTodo = async (id) => {
    const todo = todos.find((todo) => todo._id === id);
    try {
      let response = await fetch(`/api/todos/${id}`, {
        method: "PATCH",
        body: JSON.stringify({ completed: !todo.completed }),
        headers: { "Content-Type": "application/json" },
      });
      response = await response.json();
      setTodos((prev) => prev.map((t) => (t._id === id ? response : t)));
    } catch (error) {
      console.log("Error toggling todo:", error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      let response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });
      response = await response.json();
      setTodos((prev) => prev.filter((todo) => todo._id !== id));
      alert(response.message);
    } catch (error) {
      console.log("Error deleting todo:", error);
    }
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        addTodo,
        deleteTodo,
        toggleTodo,
        updateTodo,
        editingTodo,
        setEditingTodo,
        editedText,
        setEditedText,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
};
