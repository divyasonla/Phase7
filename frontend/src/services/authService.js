import api, { setAuthToken } from './api';

const register = async (payload) => {
  try {
    const { data } = await api.post('/auth/register', payload);
    if (data?.token) setAuthToken(data.token);
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};

const login = async (payload) => {
  try {
    const { data } = await api.post('/auth/login', payload);
    if (data?.token) setAuthToken(data.token);
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};

const setToken = (token) => setAuthToken(token);

export default { register, login, setToken };
