import React, { createContext, useState, useContext, useEffect } from "react";
import { saveToStorage, loadFromStorage } from "../utils/storage";
import { useAuth } from "./AuthContext";  // ✅ corrected

const ProjectContext = createContext();
export const useProjects = () => useContext(ProjectContext);

export const ProjectProvider = ({ children }) => {
  const [projects, setProjects] = useState(() => loadFromStorage("projects", []));

  useEffect(() => {
    saveToStorage("projects", projects);
  }, [projects]);

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: Date.now(), tasks: [] }]);
  };

  const addTask = (projectId, task) => {
    setProjects(projects.map((p) =>
      p.id === projectId
        ? { ...p, tasks: [...p.tasks, { id: Date.now(), name: task, done: false }] }
        : p
    ));
  };

  const toggleTask = (projectId, taskId) => {
    setProjects(projects.map((p) =>
      p.id === projectId
        ? {
            ...p,
            tasks: p.tasks.map((t) =>
              t.id === taskId ? { ...t, done: !t.done } : t
            ),
          }
        : p
    ));
  };

  return (
    <ProjectContext.Provider value={{ projects, addProject, addTask, toggleTask }}>
      {children}
    </ProjectContext.Provider>
  );
};

