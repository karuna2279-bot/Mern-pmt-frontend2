import React, { useEffect, useState } from 'react';
import API from '../api/api';

export default function Tasks() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get('/tasks');
        setTasks(res.data);
      } catch (err) {
        console.error("Error fetching tasks:", err);
      }
    };
    fetchTasks();
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Task List</h2>
      <ul>
        {tasks.map((t) => (
          <li key={t._id} className="border p-2 mb-2 rounded">
             <span className={t.completed ? "line-through" : ""}>
              {t.title}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
