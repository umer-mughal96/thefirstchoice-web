import axios from 'axios'


export const getUserAccountService = async () => await axios.get(`/api/v1/account/me`)