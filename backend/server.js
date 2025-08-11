import express from 'express'
import dotenv from 'dotenv'
import { connectDB } from './config/db.js';
import todoRoutes from './routes/todo.routes.js';
import cors from 'cors'; // ✅ use import, not require (to match ESModules)

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors({ origin: "http://localhost:5173" })); // allow your React dev server

app.use('/api/todos',todoRoutes)
 
app.listen(5000, async () => {
            await connectDB(); 
        }); 
 