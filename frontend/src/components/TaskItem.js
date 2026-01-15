import React from "react";
import { useState } from "react";

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState(task.title);

  const handleUpdate = () => {
    onUpdate(task.id, { ...task, title });
    setIsEditing(false);
  };

  return (
    <li className="flex items-center justify-between bg-white p-4 rounded shadow">
      {isEditing ? (
        <div className="flex gap-2 w-full">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="flex-1 p-2 border rounded focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
          <button
            onClick={handleUpdate}
            className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition"
          >
            Save
          </button>
        </div>
      ) : (
        <>
          <span className="text-lg">{task.title}</span>
          <div className="flex gap-2">
            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 transition"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(task.id)}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Delete
            </button>
          </div>
        </>
      )}
    </li>
  );
}
