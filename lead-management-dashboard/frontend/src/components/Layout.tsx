import React, { useContext } from 'react';
import { Outlet, Navigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Layout: React.FC = () => {
  const { isAuthenticated, logout, name, role } = useContext(AuthContext);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-white shadow-sm p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold text-gray-800">Lead Dashboard</h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">{name} ({role})</span>
          <button onClick={logout} className="text-sm bg-gray-200 px-3 py-1 rounded hover:bg-gray-300">
            Logout
          </button>
        </div>
      </header>
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
