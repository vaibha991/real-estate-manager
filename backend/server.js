import cors from 'cors';
import express from 'express'
import http from 'http';
import 'dotenv/config';
import { connectDB } from './config/db.js';


const app = express();
const PORT = 5000;
 


connectDB();

app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.send("API WORKING");
});


const server = http.createServer(app);


server.listen(PORT, ()  => {
    console.log(`Server started on http://localhost:${PORT}`)
});