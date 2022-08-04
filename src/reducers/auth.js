import * as authConstants from '../actions/auth/constants';


const iniitialState = {
	loading: false,
	user: null,
	error: null
};

export const Auth = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case authConstants.REGISTER_USER_REQUEST:
			case authConstants.LOGIN_USER_REQUEST:
			return {
				...state,
				loading: true
			}
		case authConstants.REGISTER_USER_SUCCESS:
			return {
				...state,
				user: payload,
				loading: false
			}
		case authConstants.REGISTER_USER_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}
		default:
			return state;
	}
};
