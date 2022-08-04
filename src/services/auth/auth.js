import axios from 'axios'

export const registerUserService = async (data) => await axios.post('http://192.168.1.13:8000/api/v1/auth/register', data)

export const loginUserService = async (data) => await axios.post('http://192.168.1.13:8000/api/v1/auth/login', data)

export const recoveryUserService = async (data) => await axios.post('http://192.168.1.13:8000/api/v1/auth/forgot-password', data)


export const updateUserService = async (data) => await axios.post('http://192.168.1.13:8000/api/v1/auth/verify', data)


export const getAllUserService = async () => {
    
    await axios.get('http://192.168.1.13:8000/api/v1/user/account',  {withCredentials: true})
    
} 
