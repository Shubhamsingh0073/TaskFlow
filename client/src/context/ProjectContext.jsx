import { createContext, useContext, useState, useEffect, useCallback } from "react";
import axios from "axios";
import { useAuth } from "../hooks/useAuth";

const ProjectContext = createContext();

export function ProjectProvider({ children }) {
  const { user } = useAuth();
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Reusable fetch function (can be called on mount or after creating a project)
    const fetchProjects = useCallback( async () => {
if (!user) {
      setProjects([]);
      return;
    }

      try {
        setLoading(true);
        const response = await axios.get(
          `${import.meta.env.VITE_API_URL}projects/all-projects`,
          {
            withCredentials: true, // Keeps your auth cookies working
          },
        );

        // Adjust if your API returns response.data.projects instead of response.data.data
        setProjects(response.data.data || []);
        setError("");
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load projects");
      } finally {
        setLoading(false);
      }
    },[user]);

    // Fetch automatically when the app loads
    useEffect(() => {
      fetchProjects();
    }, [fetchProjects]);

  return (
    <ProjectContext.Provider
      value={{
        projects,
        setProjects,
        loading,
        error,
        fetchProjects, // Exposed so you can re-fetch after creating a new project
      }}
    >
      {children}
    </ProjectContext.Provider>
  );
}

// Custom hook to use the context easily in any file
export const useProjects = () => {
  return useContext(ProjectContext);
};
