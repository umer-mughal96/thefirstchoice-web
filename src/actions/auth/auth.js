import * as constants from "./constants";
import { registerUserService } from "services/auth/auth";
import { loginUserService } from "services/auth/auth";



export const registerUser = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.REGISTER_USER_REQUEST});
		const res = await registerUserService(data)

		if(res.data.success == true){
			console.log('first')
			dispatch({type: constants.REGISTER_USER_SUCCESS, payload: res.data})
			history.push('/auth/sign-in')
		}
	} catch (err) {
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	dispatch({type: constants.REGISTER_USER_FAILED})
	}
};

export const loginUser = (data, history) => async (dispatch) => {
	try {
		dispatch({type: constants.LOGIN_USER_REQUEST});
		const res = await loginUserService(data)
        console.log("🚀 ~ file: auth.js ~ line 27 ~ loginUser ~ res", res)

		if(res.data.success == true){
			console.log('first')
			dispatch({type: constants.LOGIN_USER_SUCCESS, payload: res.data})
			history.push('/auth/sign-in')
		}
	} catch (err) {
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};


