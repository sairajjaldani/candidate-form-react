import axios from 'axios';

const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

const api = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

export const submitCandidate = async (data) => {
  const response = await api.post('/api/candidates', data);
  return response.data;
};

export const uploadResume = async (id, file) => {
  const formData = new FormData();
  formData.append('file', file);
  const response = await api.post(`/api/candidates/${id}/resume`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data;
};
