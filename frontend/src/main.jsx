import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './App.css'
import { TodoProvider } from "./context/TodoContext";


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <TodoProvider>
    <App />
  </TodoProvider>
  </StrictMode>,
)
