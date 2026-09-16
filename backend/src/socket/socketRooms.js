const organizationRoom = (organizationId) => {
    return `organization:${organizationId}`;
};

const projectRoom = (projectId) => {
    return `project:${projectId}`;
};

const userRoom = (userId) => {
    return `user:${userId}`;
};

module.exports = {
    organizationRoom,
    projectRoom,
    userRoom,
};