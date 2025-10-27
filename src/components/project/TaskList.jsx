import React from "react";
import { useProjects } from "../../context/ProjectContext";

export default function TaskList({ project }) {
  const { toggleTask } = useProjects();

  return (
    <ul className="space-y-2">
      {project.tasks.length === 0 ? (
        <p className="text-gray-500">No tasks yet. Add your first one!</p>
      ) : (
        project.tasks.map((task) => (
          <li
            key={task.id}
            className="flex items-center justify-between bg-white p-3 rounded-lg shadow"
          >
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={task.done}
                onChange={() => toggleTask(project.id, task.id)}
                className="w-4 h-4"
              />
              <span className={task.done ? "line-through text-gray-500" : ""}>
                {task.name}
              </span>
            </label>
          </li>
        ))
      )}
    </ul>
  );
}
