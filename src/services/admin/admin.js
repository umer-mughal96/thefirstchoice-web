import axios from 'axios'


export const getUserAccountService = async () => await axios.get(`/api/v1/account/me`)

export const addUserFundService = (data) => axios.post(`/api/v1/fund/add`, data)

export const getAllUserFundService = () => axios.get(`/api/v1/fund`)

export const buyMembershipService = (data) => axios.post(`/api/v1/membership/buy`, data)

export const getAllUserMembershipsService = () => axios.get(`/api/v1/membership/all`)