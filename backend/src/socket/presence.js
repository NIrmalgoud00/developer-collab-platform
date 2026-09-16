const onlineUsers = new Map();

const userConnected = (userId) => {
    const currentCount = onlineUsers.get(userId) || 0;

    onlineUsers.set(userId, currentCount + 1);

    return currentCount === 0;
};

const userDisconnected = (userId) => {
    const currentCount = onlineUsers.get(userId) || 0;

    if (currentCount <= 1) {
        onlineUsers.delete(userId);
        return true;
    }

    onlineUsers.set(userId, currentCount - 1);

    return false;
};

const isUserOnline = (userId) => {
    return onlineUsers.has(userId);
};

module.exports = {
    userConnected,
    userDisconnected,
    isUserOnline,
};