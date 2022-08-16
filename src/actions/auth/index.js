import * as constants from "./constants";
import {registerUserService} from "services/auth/auth";
import {loginUserService} from "services/auth/auth";
import {recoveryUserService} from "services/auth/auth";
import {updateUserService} from "services/auth/auth";
import {getAllUserService} from "services/auth/auth";
import {SuccessNoty, ErrorNoty} from "utils/notifications";
import {activateAccountService} from "services/auth/auth";
import {logoutUserServive} from "services/auth/auth";
import {checkUserStatus, getMeService} from "../../services/auth/auth";
import {successNotification} from "../../utils/notifications";



export const registerUser = (data, history, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.REGISTER_USER_REQUEST});
		const res = await registerUserService(data)

		if (res.data.success == true) {
			toast({
				title: 'Activation!',
				description: 'Check your email to activate your account.',
				status: 'error',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
			dispatch({type: constants.REGISTER_USER_SUCCESS})
			history.push('/auth/sign-in')
		}


	} catch (err) {
		console.log(err.response.data.msg)
		toast({
			title: 'Register Account!',
			description: err.response.data.msg,
			status: 'error',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.REGISTER_USER_FAILED})
	}
};

export const getMe = (toast) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_ME_REQUEST});
		const res = await getMeService();
		if (res.data.success == true) {
			dispatch({type: constants.GET_ME_SUCCESS, payload: res.data.user})
		}


	} catch (err) {
		console.log(err.response.data.msg)
		toast({
			title: 'Account Info',
			description: err.response.data.msg,
			status: 'error',
			duration: 40000,
			isClosable: true,
			position: 'top'
		})
		setTimeout(() => {

			dispatch({type: constants.GET_ME_FAILED})
		}, 4000)
	}
};



export const status = () => async (dispatch) => {
	try {
		dispatch({type: constants.USER_SESSION_REQUEST});
		const res = await checkUserStatus()
		if (res.data.success == true) {
			dispatch({type: constants.USER_SESSION_SUCCESS})
		}
	} catch (err) {
		dispatch({type: constants.USER_SESSION_FAILED, })
	}
};

export const loginUser = (data, history, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.LOGIN_USER_REQUEST});
		const res = await loginUserService(data)
		if (res.data.success == true && res.data.activated && !res.data.blocked) {
			console.log('111111112', res)
			dispatch({type: constants.LOGIN_USER_SUCCESS})
			toast({
				title: 'Success!',
				description: "Logged In!",
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
			history.push('/user/default')
		}
	} catch (err) {
		console.log(err.response.data.msg)
		toast({
			title: 'SignIn!',
			description: err.response.data.msg,
			status: 'error',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.LOGIN_USER_FAILED, payload: err})
	}
};


export const logoutUser = (history) => async (dispatch) => {
	try {
		dispatch({type: constants.USER_LOGOUT_REQUEST});
		const res = await logoutUserServive();
		if (res?.data?.success == true) {
			dispatch({type: constants.USER_LOGOUT_SUCCESS})
			dispatch({type: constants.CLEAR_USER_INFO})
		}

	} catch (err) {
		// ErrorNoty(err.message)
		dispatch({type: constants.USER_LOGOUT_FAILED, payload: err})
	}
};





export const userRecovery = (data, history, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.RECOVERY_USER_REQUEST});
		const res = await recoveryUserService(data)

		if (res.data.success == true) {
			dispatch({type: constants.RECOVERY_USER_SUCCESS})
			toast({
				title: 'Recover Account!',
				description: 'Email sent check your inbox!',
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
			history.push('/auth/change-password')
		}
	} catch (err) {
		console.log(err.response.data.msg)
		toast({
			title: 'Recover Account!',
			description: err.response.data.msg,
			status: 'error',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.RECOVERY_USER_FAILED, payload: err})
	}
};


export const updatePassword = (data, history, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.VERIFY_PASSWORD_REQUEST});
		const res = await updateUserService(data)
		console.log("🚀 ~ file: auth.js ~ line 27 ~ recoveryUser ~ res", res.data)

		if (res.data.success == true) {
			toast({
				title: 'Recover Account!',
				description: 'Account restore please login!',
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
			dispatch({type: constants.VERIFY_PASSWORD_SUCCESS, payload: res.data.loginUser})
			history.push('/auth/sign-in')
		}
	} catch (err) {
		console.log(err.response.data.msg)
		toast({
			title: 'Recover Account!',
			description: err.response.data.msg,
			status: 'error',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.VERIFY_PASSWORD_FAILED, payload: err})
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


export const activateAccount = (token, history, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.ACTIVATE_ACCOUNT_REQUEST});
		const res = await activateAccountService(token)
		toast({
			title: 'Activated!',
			description: 'Your account has been activated',
			status: 'success',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		setTimeout(()=>{

			history.push('/auth/sign-in')
		},[2500])

	} catch (err) {
		dispatch({type: constants.ACTIVATE_ACCOUNT_FAILED, payload: err})
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};