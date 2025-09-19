import express, { json } from 'express';
import cors from 'cors';
import 'dotenv/config'

import connectDB from './config/mongodb.js';
import userRouter from './routes/userRoutes.js';
import imageRouter from './routes/imageRoutes.js';

const PORT = process.env.PORT || 4000;
const app = express();

//all the request going to pass through json
app.use(express.json());
app.use(cors());
await connectDB();

//http://localhost:4000/api/user/register this will hit the registerUser function inside the Routes file
app.use('/api/user', userRouter);
app.use('/api/image', imageRouter);
app.get('/', (req, res) => res.send("API is Working"));

app.listen(PORT, () => console.log(`Server running on Port ${PORT}`));