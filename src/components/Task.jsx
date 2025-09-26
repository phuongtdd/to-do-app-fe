import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./task.css";

function Task({ task, deleteTask, onChangeStatus, onEditTask }) {
    return (
        <div className="card mb-3 shadow-sm">
            <div className="card-body d-flex justify-content-between align-items-center">
                <div>
                    <input
                        type="checkbox"
                        className="form-check-input me-2"
                        checked={task.status === "Completed"}
                        onChange={(e) => onChangeStatus(e, task.taskId, task.title)}
                    />
                    <span className={task.status === "Completed" ? "text-decoration-line-through text-muted" : ""}>
                        {task.title}
                    </span>
                    <div className="text-muted small">
                        {task.description && <div>Description: {task.description}</div>}
                        {task.priority && <div>Priority: {task.priority}</div>}
                        {task.dueDate && <div>Due: {task.dueDate}</div>}
                        <div>Created by: {task.username}</div>
                        <div>Status: <strong>{task.status}</strong></div>
                    </div>
                </div>
                <div>
                    <button className="btn btn-sm btn-warning me-2" onClick={onEditTask}>
                        Edit
                    </button>
                    <button className="btn btn-sm btn-danger" onClick={deleteTask}>
                        Delete
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Task;
