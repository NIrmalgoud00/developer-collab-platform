const {
    userRoom
} = require("../socketRooms");

const {
    userConnected,
} = require("../presence");

const registerUserEvents = (io, socket) => {
    const userId = socket.user._id.toString();

    const room =
        userRoom(
            userId
        );

    socket.join(room);

    // Track presence
    const becameOnline = userConnected(userId);

    // Notify only when user actually became online
    if (becameOnline) {
        io.emit("user:online", {
            userId,
        }); 0
    }

    console.log(`User connected: ${userId}`);
};

module.exports = registerUserEvents;