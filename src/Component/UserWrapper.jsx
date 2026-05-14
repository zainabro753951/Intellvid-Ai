import axios from 'axios';
import React, { useContext, useEffect, useState } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { UserDataContext } from '../Context/UserContext';

const UserWrapper = ({ children }) => {
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const { user, setuser } = useContext(UserDataContext);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/user/checkAuthroute`, {
          withCredentials: true,
        });
        if (response.status === 200) {
          setuser(response.data.user);
        }
      } catch (err) {
        setuser(null); // Important to update global state properly
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  useEffect(() => {
    if (!loading && !user) {
      navigate('/dashboard/login');
    }
  }, [loading, user, navigate]);

  if (loading) return <>Loading...</>;

  return user ? children || <Outlet /> : null;
};

export default UserWrapper;
