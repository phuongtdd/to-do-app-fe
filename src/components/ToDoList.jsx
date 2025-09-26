import axios from "axios";
import React, {useEffect, useState} from "react";
import Task from "./Task";
import 'bootstrap/dist/css/bootstrap.min.css';

function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");
    const [editTask, setEditTask] = useState("");

    useEffect(() => {
        axios.get("http://localhost:8081/api/tasks")
            .then((res) => setTasks(res.data.result))
            .catch((err) => console.error(err));
    }, []);

    const handleInputTask = (event) => setNewTask(event.target.value);

    const addTask = () => {
        if (editTask) {
            axios.put(`http://localhost:8081/api/task/${editTask.taskId}`, {
                title: newTask,
                userId: "78e9138e-f18c-4047-8f6e-85f6a8c54788",
                status: editTask.status,
            }).then(res => {
                if(res.data.code === 1000){
                    setTasks(prev => prev.map(
                        task => task.taskId === editTask.taskId ? res.data.result : task
                    ));
                }
            });
            setNewTask("");
            setEditTask("");
        } else {
            if (newTask.trim() !== "") {
                axios.post("http://localhost:8081/api/task",{
                    title: newTask,
                    userId: "78e9138e-f18c-4047-8f6e-85f6a8c54788"
                }).then(res =>{
                    if(res.data.code === 1000){
                        setTasks(prev => [...prev, res.data.result]);
                    }
                });
                setNewTask("");
            }
        }
    };

    const deleteTask = (taskId) => {
        axios.delete(`http://localhost:8081/api/task/${taskId}`)
            .then(() => setTasks(prevTasks => prevTasks.filter(task => task.taskId !== taskId)));
    };

    const handleUpdateStatus = (e, taskId, title) => {
        const newStatus = e.target.checked ? 'Completed' : 'Pending';
        axios.put(`http://localhost:8081/api/task/${taskId}`, {
            title,
            userId: "78e9138e-f18c-4047-8f6e-85f6a8c54788",
            status: newStatus
        }).then(res =>{
            if(res.data.code === 1000){
                setTasks(prevTasks =>
                    prevTasks.map((task) => task.taskId === taskId ? { ...task, status: newStatus } : task)
                )
            }
        });
    };

    const handleEditTask = (taskId) => {
        const editTask = tasks.find((task) => task.taskId === taskId);
        setEditTask(editTask);
        setNewTask(editTask.title);
    };

    return (
        <div className="container mt-5">
            <div className="card shadow-lg">
                <div className="card-body">
                    <h1 className="text-center mb-4">📝 To Do List</h1>

                    <div className="input-group mb-3">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Input your task..."
                            value={newTask}
                            onChange={handleInputTask}
                        />
                        <button
                            className={`btn ${editTask ? "btn-warning" : "btn-primary"}`}
                            onClick={addTask}
                        >
                            {editTask ? 'Update Task' : 'Add Task'}
                        </button>
                    </div>

                    <ul className="list-group">
                        {tasks.map((task, index) => (
                            <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                                <Task
                                    task={task}
                                    deleteTask={() => deleteTask(task.taskId)}
                                    onChangeStatus={handleUpdateStatus}
                                    onEditTask={() => handleEditTask(task.taskId)}
                                />
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}

export default ToDoList;
