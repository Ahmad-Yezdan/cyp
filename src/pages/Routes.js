

import React, { useContext } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Frontend from './Frontend';
import Dashboard from './Dashboard';
import Authentication from './Authentication';
import PrivateRoute from '../components/PrivateRoute';
import { AuthContext } from '../context/AuthContext';
import Chat from './Chat/Chat';
export default function Index() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <BrowserRouter>
      <Routes>
        {/* Frontend routes */}
        <Route path="/*" element={<Frontend />} />

        {/* Authentication routes */}
        <Route
          path="/auth/*"
          element={
            !isAuthenticated ? (
              <Authentication />
            ) : (
              <Navigate to="/dashboard" replace />
            )
          }
        />

        {/* Dashboard route (protected) */}
        <Route path="/dashboard/*" element={<PrivateRoute component={Dashboard} />} />
        <Route path="/chat/*" element={<PrivateRoute component={Chat} />} />

      </Routes>
    </BrowserRouter>
  );
}

