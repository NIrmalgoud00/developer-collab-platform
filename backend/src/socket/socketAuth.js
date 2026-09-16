const jwt = require("jsonwebtoken");
const User = require("../models/User");

const socketAuth = async (socket, next) => {

    try {

        let token = socket.handshake.auth?.token;

        if (!token) {
            const authHeader =
                socket.handshake.headers.authorization;

            if (
                authHeader &&
                authHeader.startsWith("Bearer ")
            ) {
                token = authHeader.split(" ")[1];
            }
        }

        if (!token) {
            return next(
                new Error("Authentication required")
            );
        }

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await User.findById(
            decoded.userId
        ).select("_id name email role");

        if (!user) {
            return next(
                new Error("User not found")
            );
        }

        socket.user = user;

        next();

    } catch (error) {
        next(
            new Error("Invalid authentication token")
        );

    }
};

module.exports = socketAuth;