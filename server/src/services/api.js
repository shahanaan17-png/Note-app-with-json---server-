import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

// GET all notes
export const getNotes = () => {
  return API.get("/notes");
};

// POST create note
export const addNote = (note) => {
  return API.post("/notes", note);
};

// PUT update note
export const editNote = (id, note) => {
  return API.put(`/notes/${id}`, note);
};

// PATCH update selected fields
export const patchNote = (id, updates) => {
  return API.patch(`/notes/${id}`, updates);
};

// DELETE note
export const removeNote = (id) => {
  return API.delete(`/notes/${id}`);
};