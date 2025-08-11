
import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Login from '../pages/Authentication/Login';


export default function PrivateRoute({ component: Component, ...rest }) {
    const { isAuthenticated, user} = useContext(AuthContext);
  

    if (!isAuthenticated || !user.emailVerified) {
        // Redirect unauthenticated users to the login page
        return <Login replace />;
    }

    // Render the dashboard component if authenticated and email verified
    return <Component {...rest} />;
}


