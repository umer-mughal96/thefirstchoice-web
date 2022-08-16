import axios from 'axios'


export const getUserAccountService = async () => await axios.get(`/api/v1/account/me`)

export const addUserFundService = (data) => axios.post(`/api/v1/fund/add`, data)

export const getAllUserFundService = (query) => axios.get(`/api/v1/fund${query}`)

export const userEarningHistoryService = (query) => axios.get(`/api/v1/history${query}`)

export const getAllSupportTicketService = (query) => axios.get(`/api/v1/support/tickets${query}`)

export const buyMembershipService = (data) => axios.post(`/api/v1/membership/buy`, data)

export const getAllUserMembershipsService = () => axios.get(`/api/v1/membership/all`)


export const uploadProfileImageService = (data) => axios.post(`/api/v1/user/profile-image`,data)

export const updateAccountDetailsService = (data) => axios.patch(`/api/v1/user/account-details`,data)

export const createWithdrawService = (amount) => axios.post('/api/v1/withdraw/create', amount)

export const getAllWithdrawService = (query) => axios.get(`/api/v1/withdraw${query}`)

export const createSupportTicketService = (data) => axios.post('/api/v1/support/appeal', data)

export const getAllReferalsService = () => axios.get(`/api/v1/user/referrals`)