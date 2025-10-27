import React from "react";
import AppRoutes from "./routes/AppRoutes";
import { AuthProvider } from "./context/AuthContext";
import { ProjectProvider } from "./context/ProjectContext";

function App() {
  return (
    <AuthProvider>
      <ProjectProvider>
        <div className="min-h-screen bg-gray-50">
          <AppRoutes />
        </div>
      </ProjectProvider>
    </AuthProvider>
  );
}

export default App;
