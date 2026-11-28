
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:8080/api/posts",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getAllPosts = () => API.get("");

export const createPost = (post) => API.post("", post);

export const deletePost = (id) => API.delete(`/${id}`);

export const updatePost = (post) => API.post("/update", post);

export const getPostById = (id) => API.get(`/${id}`);
