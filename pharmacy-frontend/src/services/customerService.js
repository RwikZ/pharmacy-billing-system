import axios from 'axios';

const BASE_URL = 'http://localhost:8081/api/customers';

export const getAllCustomers = () => axios.get(BASE_URL);
export const addCustomer = (customer) => axios.post(BASE_URL, customer);
export const updateCustomer = (id, customer) => axios.put(`${BASE_URL}/${id}`, customer);
export const deleteCustomer = (id) => axios.delete(`${BASE_URL}/${id}`);