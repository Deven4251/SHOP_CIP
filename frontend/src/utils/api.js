import { API_BASE_URL } from '../constants/api';

const defaultOptions = {
  headers: {
    'Content-Type': 'application/json',
  },
  credentials: 'include',
};

export const apiFetch = async (endpoint, options = {}) => {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...defaultOptions,
    ...options,
    headers: {
      ...defaultOptions.headers,
      ...options.headers,
    },
  });

  return response.json();
};

export const getImageUrl = (pic) => `${API_BASE_URL}/${pic}`;

export { API_BASE_URL };
