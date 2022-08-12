import * as adminConstants from '../actions/admin/constants';


const iniitialState = {
	loading: false,
	userAccount: null,
	error: null
};


export const Admin = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case adminConstants.GET_USER_REQUEST:
			case adminConstants.ADD_USER_FUND_REQUEST:
			case adminConstants.GET_ALL_USER_FUND_REQUEST:
				case adminConstants.BUY_MEMBERSHIP_REQUEST:
					case adminConstants.GET_ALL_MEMBERSHIPS_REQUEST:
			return {
				...state,
				loading: true
			}
		case adminConstants.GET_USER_SUCCESS:
			return {
				...state,
				userAccount: payload,
				loading: false
			}
		case adminConstants.GET_USER_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

			case adminConstants.ADD_USER_FUND_SUCCESS:
				return {
					...state,
					loading: false
				}
			case adminConstants.ADD_USER_FUND_FAILED:
				return {
					...state,
					loading: false,
					error: payload
				}

			case adminConstants.GET_ALL_USER_FUND_SUCCESS:
				return {
					...state,
					loading: false
				}
			case adminConstants.GET_ALL_USER_FUND_FAILED:
				return {
					...state,
					loading: false,
					error: payload
				}


				case adminConstants.BUY_MEMBERSHIP_SUCCESS:
				return {
					...state,
					loading: false
				}
			case adminConstants.BUY_MEMBERSHIP_FAILED:
				return {
					...state,
					loading: false,
					error: payload
				}


				case adminConstants.GET_ALL_MEMBERSHIPS_SUCCESS:
				return {
					...state,
					loading: false
				}
			case adminConstants.GET_ALL_MEMBERSHIPS_FAILED:
				return {
					...state,
					loading: false,
					error: payload
				}
		default:
			return state;
	}
};
