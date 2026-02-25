import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { RootState, AppDispatch } from '@/store';
import { login, logout, setUser } from '@/store/authSlice';
import api from '@/services/api';
import type { LoginRequest } from '@/types';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { user, isAuthenticated, loading } = useSelector((state: RootState) => state.auth);

  const handleLogin = async (credentials: LoginRequest) => {
    dispatch(login());
    try {
      const { data } = await api.post('/auth/login', credentials);
      localStorage.setItem('accessToken', data.accessToken);
      localStorage.setItem('refreshToken', data.refreshToken);
      dispatch(setUser(data.user));
      navigate('/');
    } catch (error: any) {
      dispatch(logout());
      throw error;
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    dispatch(logout());
    navigate('/login');
  };

  return { user, isAuthenticated, loading, login: handleLogin, logout: handleLogout };
};
