import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
    const [isAuthorized, setIsAuthorized] = useState(null);
    const [firstLogin , setFirstLogin]= useState(localStorage.getItem('firstLogin'))

    useEffect(() => {
        const data = JSON.parse(localStorage.getItem('user'));
        const token = data?.access_token
        setIsAuthorized(!!token); 
        setFirstLogin(localStorage.getItem('firstLogin'))
    }, []);

    if (isAuthorized === null) {
        return <div>Loading...</div>; 
    }
    if (firstLogin === 'true') {
    
    
        return firstLogin ? <Navigate to='/reset-password' /> :<Outlet /> ;
    }
    else
    {

        return isAuthorized ? <Outlet /> : <Navigate to='/login' />;
    }

};

export default ProtectedRoute;
