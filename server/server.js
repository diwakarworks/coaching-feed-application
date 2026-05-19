require('dotenv').config();
const cors = require('cors');
const express = require('express');
const http = require('http');
const connectDB = require('./config/db');
const initializeSocket = require('./config/socket');
const feedRoutes  = require('./routes/feedRoutes');




connectDB();

const app = express();

app.use(cors());
app.use(express.json());



const server = http.createServer(app);
const io = initializeSocket(server);

app.set("io", io);




app.use('/api/feed', feedRoutes);

const PORT = process.env.PORT || 5004;

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));