require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/errorMiddleware');
const authRouter = require('./routes/authRouter');
const taskRoutes = require('./routes/taskRoutes');
const authMiddleware = require('./middleware/auth');

const app = express();
app.use(cors({ origin: process.env.UI_URI }));
app.use(express.json());

connectDB();

app.get('/', (req, res) => res.send('ToDo API is running'));

app.use('/auth', authRouter);
app.use('/tasks', authMiddleware, taskRoutes);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
