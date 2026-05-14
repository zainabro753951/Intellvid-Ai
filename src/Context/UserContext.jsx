import React, { createContext, useEffect, useState } from 'react';
import axios from 'axios';

export const UserDataContext = createContext();

function UserContext({ children }) {
  const [user, setuser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_SERVER_URL}/api/user/checkAuthroute`, {
          withCredentials: true, // Send cookie
        });
        setuser(res.data.user);
      } catch (err) {
        setuser(null); // Not logged in
      } finally {
        setLoading(false); // Done checking
      }
    };

    checkAuth();
  }, []);

  return (
    <UserDataContext.Provider value={{ user, setuser, loading }}>
      {children}
    </UserDataContext.Provider>
  );
}

export default UserContext;
