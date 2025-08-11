import { useState } from "react";
import { useTodo } from "../context/TodoContext";

const TodoForm = () => {
  const [newTodo, setNewTodo] = useState("");
  const { addTodo } = useTodo();
  const [error,setError] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault();
if(!newTodo.trim()){
  setError(true)
  return
}
    addTodo(newTodo);
    setNewTodo("");
    setError(false)

  };

  return (
    <>
    <form
      onSubmit={handleSubmit}
      className="flex gap-2 items-center shadow-sm border border-gray-200 p-2 rounded-lg"
    >
      <input
        className="outline-none px-3 py-2 flex-1 text-gray-700 placeholder-gray-400"
        placeholder="What needs to be done?"
        value={newTodo}
        onChange={(e) => {setNewTodo(e.target.value);setError(false)}}
        type="text"
        required
      />
      <button
        type="submit"
        className="bg-blue-500 hover:bg-blue-600 cursor-pointer rounded-md text-white font-medium px-4 py-2"
      >
        Add Task
      </button>
    </form>
    { error && <p className=" text-red-500">Input can not be empty</p>}

    </>
  );
};

export default TodoForm;
