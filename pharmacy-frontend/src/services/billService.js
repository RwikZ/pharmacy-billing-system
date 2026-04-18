import axios from 'axios';

const BASE_URL = 'http://localhost:8081/api/bills';

export const getAllBills = () => axios.get(BASE_URL);
export const createBill = (billData) => axios.post(BASE_URL, billData);