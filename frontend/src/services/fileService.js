import api from './api';

const uploadFile = async (formData) => {
  try {
    const { data } = await api.post('/files/upload', formData, { headers: { 'Content-Type': 'multipart/form-data' } });
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};

const getFilesByProject = async (projectId) => {
  try {
    const { data } = await api.get(`/files/project/${projectId}`);
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};

export default { uploadFile, getFilesByProject };
