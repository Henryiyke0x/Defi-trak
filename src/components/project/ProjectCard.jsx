import React from "react";
import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  const completedTasks = project.tasks.filter((t) => t.done).length;
  const progress =
    project.tasks.length > 0
      ? (completedTasks / project.tasks.length) * 100
      : 0;

  return (
    <Link to={`/project/${project.id}`}>
      <div className="bg-white shadow-md rounded-lg p-4 hover:shadow-lg transition">
        <h2 className="text-lg font-semibold">{project.name}</h2>
        <p className="text-sm text-gray-500">{project.description}</p>

        <div className="mt-4">
          <div className="h-2 bg-gray-200 rounded">
            <div
              className="h-2 bg-blue-600 rounded"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-xs mt-1 text-gray-500">
            {completedTasks}/{project.tasks.length} tasks done
          </p>
        </div>
      </div>
    </Link>
  );
}
