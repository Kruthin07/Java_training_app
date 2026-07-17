import axios from "axios";

const API_URL = "http://localhost:8094/api/users";

export const getUsers = () => {
    return axios.get(API_URL);
};

export const createUser = (user) => {
    return axios.post(API_URL, user);
};

export const updateUser = (id, user) => {
    return axios.put(`${API_URL}/${id}`, user);
};

export const deleteUser = (id) => {
    return axios.delete(`${API_URL}/${id}`);
};