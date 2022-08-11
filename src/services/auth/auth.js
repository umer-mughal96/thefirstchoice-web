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

export const logoutUserServive = async (token) => {
  await axios.get(`/api/v1/auth/logout?token=${token}`);
};

export const activateAccountService = async (token) =>
  await axios.post(`/api/v1/auth/verify-acc?token=${token}`);
