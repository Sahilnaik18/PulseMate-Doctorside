import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Appointments from "./pages/Appointments";
import Queue from "./pages/Queue";
import Patients from "./pages/Patients";
import PatientDetail from "./pages/PatientDetail";
import Reports from "./pages/Reports";
import Messages from "./pages/Messages";
import Profile from "./pages/Profile";
import Settings from "./pages/Settings";

function ProtectedRoute({ isAuth, children }) {
  return isAuth ? children : <Navigate to="/login" replace />;
}

export default function App() {
  const [isAuth, setIsAuth] = useState(false);

  const props = { onLogout: () => setIsAuth(false) };

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login onLogin={() => setIsAuth(true)} />} />
        <Route path="/" element={<Navigate to={isAuth ? "/dashboard" : "/login"} replace />} />

        <Route path="/dashboard" element={<ProtectedRoute isAuth={isAuth}><Dashboard {...props} /></ProtectedRoute>} />
        <Route path="/appointments" element={<ProtectedRoute isAuth={isAuth}><Appointments {...props} /></ProtectedRoute>} />
        <Route path="/queue" element={<ProtectedRoute isAuth={isAuth}><Queue {...props} /></ProtectedRoute>} />
        <Route path="/patients" element={<ProtectedRoute isAuth={isAuth}><Patients {...props} /></ProtectedRoute>} />
        <Route path="/patients/:id" element={<ProtectedRoute isAuth={isAuth}><PatientDetail {...props} /></ProtectedRoute>} />
        <Route path="/reports" element={<ProtectedRoute isAuth={isAuth}><Reports {...props} /></ProtectedRoute>} />
        <Route path="/messages" element={<ProtectedRoute isAuth={isAuth}><Messages {...props} /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute isAuth={isAuth}><Profile {...props} /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute isAuth={isAuth}><Settings {...props} /></ProtectedRoute>} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
