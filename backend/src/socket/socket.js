const { Server } = require("socket.io");

const socketAuth = require("./socketAuth");

const registerSocketEvents = require("./socketEvent");

const {
    userDisconnected,
} = require("./presence");

const initializeSocket = (httpServer) => {

    const io = new Server(httpServer, {
        cors: {
            origin: process.env.CLIENT_URL,
            credentials: true,
        },
    });

    io.use(socketAuth);

    io.on("connection", (socket) => {

        const userId = socket.user._id.toString();

        // Register all socket events
        registerSocketEvents(io, socket);

        socket.on("disconnect", (reason) => {

            // Notify only when all user's sockets are gone
            const stillOnline = userDisconnected(userId);

            if (stillOnline) {
                io.emit("user:offline", {
                    userId,
                });

                console.log(`User disconnected: ${userId} ${reason}`);
            }
        });

    });

    return io;
};

module.exports = {
    initializeSocket,
};