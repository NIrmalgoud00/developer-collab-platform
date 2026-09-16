require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db");
const http = require("http");
const { initializeSocket } = require("./socket/socket")

connectDB();

const PORT = process.env.PORT || 5000;

const httpServer = http.createServer(app);

const io = initializeSocket(httpServer);

app.set("io", io);

httpServer.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});