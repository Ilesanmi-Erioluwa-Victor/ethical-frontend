import React from "react";
import { useAuth } from "../../contexts/AuthContext";

const Header: React.FC = () => {
  const { user, logout } = useAuth();

  return (
    <header>
      <div className="container">
        <nav>
          <div className="logo">
            <i className="fas fa-shield-alt"></i>
            <span>{import.meta.env.VITE_APP_NAME}</span>
          </div>
          <div className="nav-links">
            <span>Welcome, {user?.name}</span>
            <button onClick={logout} className="logout-btn">
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
