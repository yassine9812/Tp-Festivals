import axios from "axios";

const API_URL = "http://localhost:3001/events";

// Get all events
export const getAllEvents = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// Get one event by ID
export const getEventById = async (id) => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

// Add new event
export const addEvent = async (event) => {
  const response = await axios.post(API_URL, event);
  return response.data;
};

// Update event
export const editEvent = async (id, event) => {
  const response = await axios.put(`${API_URL}/${id}`, event);
  return response.data;
};

// Delete event
export const deleteEvent = async (id) => {
  await axios.delete(`${API_URL}/${id}`);
};
