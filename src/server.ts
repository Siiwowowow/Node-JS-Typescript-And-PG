import express, { Request, Response } from 'express';
import {Pool} from "pg"
import dotenv from "dotenv"
import path from "path"
dotenv.config({path:path.join(process.cwd(),".env")});
const app = express();
const port = 5000;
app.use(express.json());
const pool = new Pool({
  connectionString:`${process.env.CONNECTION_STRING}`
});
const initDB = async()=>{
    await pool.query(`
    CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    age INT NOT NULL,
    phone VARCHAR(15),
    address TEXT,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
    )
    `)
    await pool.query(`
    CREATE TABLE IF NOT EXISTS todo(
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) ON DELETE CASCADE,
        title VARCHAR(255) NOT NULL,
        description TEXT,
        completed BOOLEAN DEFAULT FALSE,
        due_date DATE,
        created_at TIMESTAMP DEFAULT NOW(),
        updated_at TIMESTAMP DEFAULT NOW()
    )
        `)
}
initDB();

app.get('/', (req: Request, res: Response) => {
  res.send('Hello Next Level Developer!');
});

app.post('/', (req: Request, res: Response) => {
  console.log(req.body); // ✅ এখানে body পাওয়ার কথা
  res.status(200).json({
    success: true,
    message: 'POST request received',
    data: req.body
  });
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

