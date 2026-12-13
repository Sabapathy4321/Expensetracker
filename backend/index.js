require('dotenv').config();

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const jwt = require('jsonwebtoken');

const AuthRouter = require('./Routes/AuthRouter');
const ProductRouter = require('./Routes/ProductRouter');
const ExpenseRouter = require('./Routes/ExpenseRouter');
const ensureAuthenticated = require('./Middlewares/Auth');

const startSimulator = require('./MessageSimulator');

require('./Models/db');

const app = express();
const PORT = process.env.PORT || 8080;

// Create HTTP server
const server = http.createServer(app);

// Configure Socket.IO
const io = new Server(server, {
    cors: {
        origin: "http://localhost:3000",
        methods: ["GET", "POST"]
    }
});

// Authenticate Socket.IO connection
io.use((socket, next) => {
    try {
        const token = socket.handshake.auth.token;
        socket.user = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        next();
    } catch (error) {
        next(new Error("Unauthorized"));
    }
});

// Socket.IO connection
io.on("connection", (socket) => {

    console.log("Frontend Connected:", socket.id);

    let stopSimulator = null;

    socket.on("startDetection", () => {
        if (!stopSimulator) {
            stopSimulator = startSimulator(socket);
        }
    });

    socket.on("stopDetection", () => {
        if (stopSimulator) {
            stopSimulator();
            stopSimulator = null;
        }
    });

    socket.on("disconnect", () => {
        if (stopSimulator) {
            stopSimulator();
        }

        console.log("Frontend Disconnected");
    });
});

// Existing Express routes
app.get('/ping', (req, res) => {
    res.send('PONG');
});

app.use(bodyParser.json());
app.use(cors());

app.use('/auth', AuthRouter);
app.use('/products', ProductRouter);
app.use('/expenses', ensureAuthenticated, ExpenseRouter);

// Start server
server.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
});