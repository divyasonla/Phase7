import api from './api';

const explain = async (payload) => {
  try {
    const { data } = await api.post('/gemini/explain', payload);
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};

const docs = async (payload) => {
  try {
    const { data } = await api.post('/gemini/docs', payload);
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};

const readme = async (payload) => {
  try {
    const { data } = await api.post('/gemini/readme', payload);
    return data;
  } catch (err) {
    return { error: err.response?.data?.message || err.message };
  }
};

export default { explain, docs, readme };
