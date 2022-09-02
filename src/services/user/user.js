import axios from 'axios'


export const getUserAccountService = () =>  axios.get(`/api/v1/account/me`)

export const addUserFundService = (data) => axios.post(`/api/v1/fund/add`, data)

export const getAllUserFundService = (query) => axios.get(`/api/v1/fund${query}&limit=5`)

export const userEarningHistoryService = (query) => axios.get(`/api/v1/history${query}`)

export const getAllSupportTicketService = (query) => axios.get(`/api/v1/support/tickets${query}&limit=5`)

export const buyMembershipService = (data) => axios.post(`/api/v1/membership/buy`, data)

export const getAllUserMembershipsService = () => axios.get(`/api/v1/membership/all`)


export const uploadProfileImageService = (data) => axios.post(`/api/v1/user/profile-image`,data)

export const updateAccountDetailsService = (data) => axios.patch(`/api/v1/user/account-details`,data)

export const createWithdrawService = (amount) => axios.post('/api/v1/withdraw/create', amount)

export const getAllWithdrawService = (query) => axios.get(`/api/v1/withdraw${query}&limit=5`)

export const createSupportTicketService = (data) => axios.post('/api/v1/support/appeal', data)

export const getUserTicketService = (query) =>  axios.get(`/api/v1/admin/ticket${query}`)

export const replyTicketService = (data) =>  axios.post(`/api/v1/admin/ticket/reply`,data);
export const getTicketAllRepliesService = (query) =>  axios.get(`/api/v1/admin/replies${query}`)

export const getAllReferalsService = () => axios.get(`/api/v1/user/referrals`)
export const getMessage = () => axios.get(`/api/v1/user/message`)