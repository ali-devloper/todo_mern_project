import { MdOutlineDone } from "react-icons/md";
import { IoClose } from "react-icons/io5";
import { MdModeEditOutline } from "react-icons/md";
import { FaTrash } from "react-icons/fa6";
import { useTodo } from "../context/TodoContext";

const TodoItem = ({ todo }) => {
  const {
    toggleTodo,
    deleteTodo,
    updateTodo,
    editingTodo,
    setEditingTodo,
    editedText,
    setEditedText,
  } = useTodo();

  const isEditing = editingTodo === todo._id;

  return (
    <div className="mb-3">
      {isEditing ? (
        <div className="flex items-center gap-x-3">
          <input
            className="flex-1 p-3 border border-gray-200 outline-none focus:ring-2 focus:ring-blue-300 shadow-inner rounded-lg"
            value={editedText}
            onChange={(e) => setEditedText(e.target.value)}
            type="text"
          />
          <div className="flex gap-x-2">
            <button
              onClick={() => updateTodo(todo._id, editedText)}
              className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer"
            >
              <MdOutlineDone />
            </button>
            <button
              className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-700 cursor-pointer"
              onClick={() => setEditingTodo(null)}
            >
              <IoClose />
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-x-4">
            <button
              onClick={() => toggleTodo(todo._id)}
              className={`cursor-pointer h-6 w-6 border rounded-full flex items-center justify-center ${
                todo.completed
                  ? "bg-green-500 border-green-500"
                  : "border-gray-300 hover:border-blue-400"
              }`}
            >
              {todo.completed && <MdOutlineDone />}
            </button>
            <span className="text-gray-800 font-medium truncate">
              {todo.text}
            </span>
          </div>
          <div className="flex gap-x-3">
            <button
              className="cursor-pointer p-2 text-blue-500 hover:text-blue-700 rounded-lg hover:bg-blue-50 duration-200"
              onClick={() => {
                setEditingTodo(todo._id);
                setEditedText(todo.text);
              }}
            >
              <MdModeEditOutline />
            </button>
            <button
              onClick={() => deleteTodo(todo._id)}
              className="cursor-pointer p-2 text-red-500 hover:text-red-700 rounded-lg hover:bg-red-50 duration-200"
            >
              <FaTrash />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default TodoItem;
