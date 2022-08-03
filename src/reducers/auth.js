import * as authConstants from '../actions/auth/constants';


const iniitialState = {
	aLoading: false,
	user: null,
	error: null
};

export const Auth = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case authConstants.USER_AUTH_LOADING:
			return {
				...state,
				aLoading: true
			}
		case authConstants.REGISTER_USER_SUCCESS:
			return {
				...state,
				user: payload,
				aLoading: false
			}
		case authConstants.REGISTER_USER_FAILED:
			return {
				...state,
				aLoading: false,
				error: payload
			}
		default:
			return state;
	}
};
