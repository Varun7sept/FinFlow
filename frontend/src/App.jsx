import { useState } from "react";
import Dashboard from "./components/Dashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import RoleSelector from "./pages/RoleSelector";

export default function App() {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [selectedRole, setSelectedRole] = useState(null);
  const [showSignup, setShowSignup] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    setUser(null);
    setSelectedRole(null);
    setShowSignup(false);
  };

  // Not logged in yet → choose role first
  if (!user && !selectedRole) {
    return <RoleSelector onSelectRole={setSelectedRole} />;
  }

  // If role chosen but not logged in
  if (!user) {
    if (showSignup && selectedRole === "user") {
      return (
        <Signup
          onSignupSuccess={() => setShowSignup(false)}
          onBack={() => setSelectedRole(null)}
        />
      );
    }

    return (
      <Login
        role={selectedRole}
        onLoginSuccess={(user) => setUser(user)}
        onSignupNavigate={() => setShowSignup(true)}
        onBack={() => setSelectedRole(null)}
      />
    );
  }

  // Logged in → redirect based on role
  if (user.role === "admin") {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  return <Dashboard onLogout={handleLogout} />;
}
