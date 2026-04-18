import axios from 'axios';

const BASE_URL = 'http://localhost:8081/api/medicines';

export const getAllMedicines = () => axios.get(BASE_URL);
export const addMedicine = (medicine) => axios.post(BASE_URL, medicine);
export const updateMedicine = (id, medicine) => axios.put(`${BASE_URL}/${id}`, medicine);
export const deleteMedicine = (id) => axios.delete(`${BASE_URL}/${id}`);