const {
    projectRoom,
} = require("../socketRooms");


const emitTaskCreated = (
    io,
    task
) => {

    io.to(
        projectRoom(task.project)
    ).emit(
        "task:created",
        {
            task,
        }
    );

};


const emitTaskUpdated = (
    io,
    task
) => {

    io.to(
        projectRoom(task.project)
    ).emit(
        "task:updated",
        {
            task,
        }
    );

};


const emitTaskDeleted = (
    io,
    task,
) => {

    io.to(
        projectRoom(task.project)
    ).emit(
        "task:deleted",
        {
            taskId: task._id,
            projectId: task.project,
        }
    );

};


const emitTaskAssigned = (
    io,
    task
) => {

    io.to(
        projectRoom(task.project)
    ).emit(
        "task:assigned",
        {
            taskId: task._id,
            projectId: task.project,
            assignee: task.assignee,
        }
    );

};


const emitTaskMoved = (
    io,
    task
) => {

    io.to(
        projectRoom(task.project)
    ).emit(
        "task:moved",
        {
            taskId: task._id,
            projectId: task.project,
            newStatus: task.status,
        }
    );

};


module.exports = {
    emitTaskCreated,
    emitTaskUpdated,
    emitTaskDeleted,
    emitTaskAssigned,
    emitTaskMoved,
};