import React, { useEffect, useState } from "react";
import TaskItem from "../components/TaskItem";
import TaskForm from "../components/Taskform";
import API from "../api/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  // Load tasks
  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get("/tasks");
        setTasks(res.data);
      } catch (err) {
        console.error("Error fetching tasks:", err.response?.data || err.message);
      }
    };
    fetchTasks();
  }, []);

  // Add
  const addTask = async (task) => {
    try {
      const res = await API.post("/tasks", task);
      setTasks([...tasks, res.data]);
    } catch (err) {
      console.error("Error adding task:", err.response?.data || err.message);
    }
  };

  // Update
  const updateTask = async (id, updatedTask) => {
    try {
      const res = await API.put(`/tasks/${id}`, updatedTask);
      setTasks(tasks.map((t) => (t._id === id ? res.data : t)));
    } catch (err) {
      console.error("Error updating task:", err.response?.data || err.message);
    }
    
  };

  // Delete
  const deleteTask = async (id) => {
    try {
      await API.delete(`/tasks/${id}`);
      setTasks(tasks.filter((t) => t._id !== id));
      console.log("Deleting task with id:", id);

    } catch (err) {
      
      console.error("Error deleting task:", err.response?.data || err.message);
   
    }

  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <h2 className="text-3xl font-bold mb-6 text-center">Task Dashboard</h2>
      <TaskForm onAdd={addTask} />
      <ul className="mt-6 space-y-4">
        {tasks.map((task) => (
          <TaskItem
            key={task._id}
            task={task}
            onUpdate={updateTask}
            onDelete={() => deleteTask(task._id)}
          />
        ))}
      </ul>
    </div>
  );
}
