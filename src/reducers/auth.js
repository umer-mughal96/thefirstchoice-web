import {UPDATE_ACCOUNNT_DETAILS_FAILED} from 'actions/user/constants';
import {UPDATE_ACCOUNNT_DETAILS_SUCCESS} from 'actions/user/constants';
import {UPDATE_ACCOUNNT_DETAILS_REQUEST} from 'actions/user/constants';
import * as authConstants from '../actions/auth/constants';


const iniitialState = {
	loading: false,
	isLoggedIn: false,
	error: null,
	user: null,
};

export const Auth = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case authConstants.REGISTER_USER_REQUEST:
		case authConstants.LOGIN_USER_REQUEST:
		case authConstants.RECOVERY_USER_REQUEST:
		case authConstants.VERIFY_PASSWORD_REQUEST:
		case UPDATE_ACCOUNNT_DETAILS_REQUEST:
			return {
				...state,
				loading: true
			}
		case authConstants.AUTH_LOADING_RESET:
			return {
				...state,
				loading: false
			}
		case authConstants.GET_ME_SUCCESS:
			return {
				...state,
				loading: false,
				user: payload
			}
		case authConstants.REGISTER_USER_SUCCESS:
			return {
				...state,
				user: payload,
				loading: false
			}
		case authConstants.REGISTER_USER_FAILED:
		case UPDATE_ACCOUNNT_DETAILS_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}


		case authConstants.LOGIN_USER_SUCCESS:
			return {
				...state,
				isLoggedIn: true,
				loading: false
			}
		case authConstants.LOGIN_USER_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

		case authConstants.USER_LOGOUT_SUCCESS:
		case authConstants.USER_SESSION_FAILED:
		case authConstants.GET_ME_FAILED:
			return {
				...state,
				user: null,
				loading: false,
				isLoggedIn: false
			}
		case authConstants.USER_LOGOUT_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}


		case authConstants.RECOVERY_USER_SUCCESS:
		case UPDATE_ACCOUNNT_DETAILS_SUCCESS:
			return {
				...state,
				loading: false
			}
		case authConstants.RECOVERY_USER_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}


		case authConstants.VERIFY_PASSWORD_SUCCESS:
			return {
				...state,
				loading: false
			}
		case authConstants.VERIFY_PASSWORD_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}
		default:
			return state;
	}
};
