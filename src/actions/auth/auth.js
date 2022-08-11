import * as constants from "./constants";
import { registerUserService } from "services/auth/auth";
import { loginUserService } from "services/auth/auth";
import { recoveryUserService } from "services/auth/auth";
import { updateUserService } from "services/auth/auth";
import { getAllUserService } from "services/auth/auth";
import { SuccessNoty, ErrorNoty } from "utils/notifications";
import { activateAccountService } from "services/auth/auth";
import { logoutUserServive } from "services/auth/auth";



export const registerUser = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.REGISTER_USER_REQUEST});
		const res = await registerUserService(data)

		if(res.data.success == true){
			SuccessNoty(res.data)
			console.log('first')
			dispatch({type: constants.REGISTER_USER_SUCCESS, payload: res.data})
			history.push('/activate')
		}

		
	} catch (err) {
		ErrorNoty(err?.response?.data?.msg)
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	dispatch({type: constants.REGISTER_USER_FAILED})
	}
};

export const loginUser = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.LOGIN_USER_REQUEST});
		const res = await loginUserService(data)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ loginUser ~ res", res.data)

		if(res.data.success == true){
			SuccessNoty(res.data)
			console.log('first')
			dispatch({type: constants.LOGIN_USER_SUCCESS, payload: res.data.loginUser})
			history.push('/admin')
		}
	} catch (err) {
		ErrorNoty(err.message)
		dispatch({type: constants.LOGIN_USER_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};


export const logoutUser = (token ,history) => async (dispatch) => {
	try {
		dispatch({type: constants.USER_LOGOUT_REQUEST});
		const res = await logoutUserServive(token)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ logoutUser ~ res", res)

		if(res.data.success == true){
			SuccessNoty(res.data)
			console.log('first')
			dispatch({type: constants.USER_LOGOUT_SUCCESS, payload: res.data})
			history.push('/auth')
		}
	} catch (err) {
		ErrorNoty(err.message)
		dispatch({type: constants.USER_LOGOUT_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};





export const userRecovery = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.RECOVERY_USER_REQUEST});
		const res = await recoveryUserService(data)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)

		if(res.data.success == true){
			console.log('first')
			dispatch({type: constants.RECOVERY_USER_SUCCESS, payload: res.data.loginUser})
			history.push('/auth/change-password')
		}
	} catch (err) {
		dispatch({type: constants.RECOVERY_USER_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};


export const updatePassword = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.VERIFY_PASSWORD_REQUEST});
		const res = await updateUserService(data)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)

		if(res.data.success == true){
			console.log('first')
			dispatch({type: constants.VERIFY_PASSWORD_SUCCESS, payload: res.data.loginUser})
			history.push('/auth/sign-in')
		}
	} catch (err) {
		dispatch({type: constants.VERIFY_PASSWORD_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};



export const getAllUsers = () => async (dispatch) => {
	try {
		dispatch({type: constants.VERIFY_PASSWORD_REQUEST});
		const res = await getAllUserService()
        console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)

	} catch (err) {
		dispatch({type: constants.VERIFY_PASSWORD_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};


export const activateAccount = (token, history) => async (dispatch) => {
	try {
		dispatch({type: constants.ACTIVATE_ACCOUNT_REQUEST});
		const res = await activateAccountService(token)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)
		history.push('/auth/sign-in')

	} catch (err) {
		dispatch({type: constants.ACTIVATE_ACCOUNT_FAILED, payload: err})
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};