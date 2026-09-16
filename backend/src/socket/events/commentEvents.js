const {
    projectRoom,
} = require("../socketRooms");


const emitCommentCreated = (
    io,
    comment
) => {

    io.to(
        projectRoom(comment.project)
    ).emit(
        "comment:created",
        {
            comment,
        }
    );

};


const emitCommentUpdated = (
    io,
    comment
) => {

    io.to(
        projectRoom(comment.project)
    ).emit(
        "comment:updated",
        {
            comment,
        }
    );

};


const emitCommentDeleted = (
    io,
    comment
) => {

    io.to(
        projectRoom(projectId)
    ).emit(
        "comment:deleted",
        {
            commentId: comment._id,
            projectId: comment.project,
        }
    );

};


module.exports = {
    emitCommentCreated,
    emitCommentUpdated,
    emitCommentDeleted,
};