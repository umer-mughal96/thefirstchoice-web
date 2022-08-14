import axios from "axios";

export const registerUserService = async (data) =>
  await axios.post("/api/v1/auth/register", data);

export const loginUserService = async (data) =>
  await axios.post("/api/v1/auth/login", data);

export const recoveryUserService = async (data) =>
  await axios.post(`/api/v1/auth/forgot-password`, data);

export const updateUserService = async (data) =>
  await axios.post(`/api/v1/auth/verify`, data);

export const getAllUserService = async () => {
  await axios.get(`/api/v1/user/account`);
};

export const logoutUserServive = () => {
  return ( axios.get(`/api/v1/auth/logout`));
};

export const getMeService = () => axios.get('/api/v1/auth/me');
export const checkUserStatus = () => axios.get(`/api/v1/auth/status`)
export const activateAccountService = async (token) =>
  await axios.post(`/api/v1/auth/verify-acc?token=${token}`);
