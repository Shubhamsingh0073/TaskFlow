import { Routes, Route, Navigate } from "react-router-dom";
import ProtectedRoute from "../routes/ProtectedRoute";
import MainLayout from "../components/layout/MainLayout";
import Dashboard from "../pages/Dashboard";
import Projects from "../pages/Projects";
import ProjectDetails from "../pages/ProjectDetails";
import MyTasks from "../pages/MyTasks";
import Login from "../pages/auth/Login";
import Register from "../pages/auth/Register";
import Calendar from "../pages/Calendar";
import Team from "../pages/Team";
import Reports from "../pages/Reports";
import Settings from "../pages/Settings";


export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route element ={<ProtectedRoute/>}>
      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/projects/:projectId" element={<ProjectDetails />} />
        <Route path="/tasks" element={<MyTasks />} />
        <Route path="/calendar" element={<Calendar />} />
        <Route path="/team" element={<Team />} />
        <Route path="/reports" element={<Reports />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      </Route>

      <Route path="/" element={<Navigate to="/login"/>} />
      <Route path="*" element={<Navigate to="/login"  />} />
    </Routes>
  );
}
