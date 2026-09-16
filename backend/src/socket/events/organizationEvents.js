const Organization =
    require("../../models/Organization");

const {
    organizationRoom,
} = require("../socketRooms");


const registerOrganizationEvents = (
    io,
    socket
) => {

    socket.on(
        "organization:join",
        async ({ organizationId }) => {

            try {

                const organization =
                    await Organization.findOne({
                        _id: organizationId,
                        "members.user":
                            socket.user._id,
                        archived: false,
                    });


                if (!organization) {

                    return socket.emit(
                        "socket:error",
                        {
                            message:
                                "You are not a member of this organization",
                        }
                    );
                }


                const room =
                    organizationRoom(
                        organizationId
                    );


                socket.join(room);


                console.log(
                    `User ${socket.user._id} joined ${room}`
                );


                socket.emit(
                    "organization:joined",
                    {
                        organizationId,
                    }
                );

            } catch (error) {

                console.error(error);

                socket.emit(
                    "socket:error",
                    {
                        message:
                            "Unable to join organization",
                    }
                );
            }

        }
    );

};


module.exports =
    registerOrganizationEvents;