import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useTodo } from "./context/TodoContext";


function App() {

  return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">
            Task Manager
          </h1>
          <TodoForm />
          <TodoList />
        </div>
      </div>
  );
}

export default App;
