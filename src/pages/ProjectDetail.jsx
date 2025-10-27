import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProjects } from "../context/ProjectContext";
import TaskList from "../components/project/TaskList";

export default function ProjectDetail() {
  const { id } = useParams();
  const { projects, addTask } = useProjects();
  const project = projects.find((p) => p.id === parseInt(id));

  const [newTask, setNewTask] = useState("");

  if (!project) {
    return <p className="p-6 text-red-600">Project not found</p>;
  }

  const handleAddTask = () => {
    if (newTask.trim()) {
      addTask(project.id, newTask);
      setNewTask("");
    }
  };

  // 🔹 Calculate progress
  const completedTasks = project.tasks.filter((t) => t.done).length;
  const progress =
    project.tasks.length > 0
      ? (completedTasks / project.tasks.length) * 100
      : 0;

  return (
    <div className="p-6">
      <Link to="/" className="text-blue-600 underline">← Back to Dashboard</Link>
      
      <h1 className="text-2xl font-bold mt-2">{project.name}</h1>
      <p className="text-gray-600">{project.description}</p>

      {/* 🔹 Progress Bar */}
      <div className="mt-4">
        <div className="h-3 bg-gray-200 rounded-lg overflow-hidden">
          <div
            className="h-3 bg-blue-600 transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-sm mt-1 text-gray-500">
          {completedTasks}/{project.tasks.length} tasks completed
        </p>
      </div>

      <div className="mt-6">
        <h2 className="text-lg font-semibold mb-2">Tasks</h2>
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            placeholder="New task"
            className="px-3 py-2 border rounded-lg w-1/2"
          />
          <button
            onClick={handleAddTask}
            className="px-4 py-2 bg-green-600 text-white rounded-lg"
          >
            + Add
          </button>
        </div>
        <TaskList project={project} />
      </div>
    </div>
  );
}

