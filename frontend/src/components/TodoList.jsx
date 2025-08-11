import { useTodo } from "../context/TodoContext";
import TodoItem from "./TodoItem";

const TodoList = () => {
  const { todos } = useTodo();

  if (todos.length === 0)
    return <p className="text-center text-gray-500 mt-6">No tasks yet!</p>;

  return (
    <div className="mt-4">
      {todos.map((todo) => (
        <TodoItem key={todo._id} todo={todo} />
      ))}
    </div>
  );
};

export default TodoList;
