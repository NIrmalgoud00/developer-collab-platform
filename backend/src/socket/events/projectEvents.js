const Project =
    require("../../models/Project");

const Organization =
    require("../../models/Organization");

const {
    projectRoom,
} = require("../socketRooms");


const registerProjectEvents = (
    io,
    socket
) => {

    socket.on(
        "project:join",
        async ({ projectId }) => {

            try {

                const project =
                    await Project.findOne({
                        _id: projectId,
                        archived: false,
                    });


                if (!project) {

                    return socket.emit(
                        "socket:error",
                        {
                            message:
                                "Project not found",
                        }
                    );
                }


                const organization =
                    await Organization.findOne({
                        _id: project.organization,
                        "members.user":
                            socket.user._id,
                        archived: false,
                    });


                if (!organization) {

                    return socket.emit(
                        "socket:error",
                        {
                            message:
                                "You don't have access to this project",
                        }
                    );
                }


                const room =
                    projectRoom(projectId);


                socket.join(room);


                socket.emit(
                    "project:joined",
                    {
                        projectId,
                    }
                );

            } catch (error) {

                console.error(error);

                socket.emit(
                    "socket:error",
                    {
                        message:
                            "Unable to join project",
                    }
                );
            }

        }
    );

};


module.exports =
    registerProjectEvents;