import { useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserDataContext } from '../Context/UserContext';

const GuestWrapper = ({ children }) => {
  const { user, loading } = useContext(UserDataContext);
  const navigate = useNavigate();

  useEffect(() => {
    if (!loading && user) {
      navigate('/dashboard/text-to-script');
    }
  }, [loading, user, navigate]);

  if (loading) return <>Loading...</>;

  return !user ? children : null;
};

export default GuestWrapper;
