import React, { useState } from "react";
import { useProjects } from "../context/ProjectContext";
import ProjectCard from "../components/project/ProjectCard";

export default function Dashboard() {
  const { projects, addProject } = useProjects();
  const [newProject, setNewProject] = useState("");

  const handleAdd = () => {
    if (newProject.trim()) {
      addProject({ name: newProject, description: "My farming project" });
      setNewProject("");
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">My Farming Projects</h1>
        <div className="flex gap-2">
          <input
            type="text"
            value={newProject}
            onChange={(e) => setNewProject(e.target.value)}
            placeholder="Project name"
            className="px-3 py-2 border rounded-lg"
          />
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg"
          >
            + Add
          </button>
        </div>
      </div>

      {projects.length === 0 ? (
        <p className="text-gray-500">No projects yet. Add your first one!</p>
      ) : (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  );
}
