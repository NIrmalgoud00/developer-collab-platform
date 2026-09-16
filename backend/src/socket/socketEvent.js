const registerOrganizationEvents =
    require("./events/organizationEvents");

const registerProjectEvents =
    require("./events/projectEvents");

const registerUserEvents =
    require("./events/userEvents");

const registerSocketEvents = (io, socket) => {
    registerUserEvents(io, socket);

    registerOrganizationEvents(io, socket);

    registerProjectEvents(io, socket);
};


module.exports = registerSocketEvents;