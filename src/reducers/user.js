import {CLEAR_USER_INFO} from '../actions/auth/constants';
import * as userContstants from '../actions/user/constants';


const iniitialState = {
	loading: false,
	userAccount: null,
	funds: null,
	withdrawls: null,
	earningHistory: null,
	supportTickets: null,
	referals: null,
	error: null,
	isPackagePurchased: false,
	message: null,
	ticketReply: null,
	ticketDetail: null,
	ticketReplies: null
};


export const User = (state = iniitialState, action) => {
	const {type, payload} = action;
	switch (type) {
		case userContstants.GET_USER_REQUEST:
		case userContstants.ADD_USER_FUND_REQUEST:
		case userContstants.GET_ALL_USER_FUND_REQUEST:
		case userContstants.BUY_MEMBERSHIP_REQUEST:
		case userContstants.GET_ALL_MEMBERSHIPS_REQUEST:
		case userContstants.WITHDRAW_FUND_REQUEST:
		case userContstants.USER_EARNING_HISTORY_REQUEST:
		case userContstants.CREATE_SUPPORT_TICKET_REQUEST:
			return {
				...state,
				loading: true
			}

		case userContstants.GET_MESSAGE_SUCCESS:
			return {
				...state,
				message: payload,
			}
		case userContstants.GET_USER_SUCCESS:
			return {
				...state,
				userAccount: payload,
				loading: false
			}
		case userContstants.GET_USER_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}
		case CLEAR_USER_INFO:
			return {
				...state,
				loading: false,
				userAccount: null
			}
		case userContstants.ADD_USER_FUND_SUCCESS:
			return {
				...state,
				loading: false,
				funds: {...state.funds, funds: [...state.funds.funds, payload]}
			}
		case userContstants.ADD_USER_FUND_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

		case userContstants.GET_ALL_USER_FUND_SUCCESS:
			return {
				...state,
				loading: false,
				funds: payload
			}
		case userContstants.GET_ALL_USER_FUND_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}


		case userContstants.BUY_MEMBERSHIP_SUCCESS:
			return {
				...state,
				loading: false,
				isPackagePurchased: true
			}
		case userContstants.BUY_MEMBERSHIP_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}
		case userContstants.GET_ALL_MEMBERSHIPS_SUCCESS:
			return {
				...state,
				loading: false
			}
		case userContstants.GET_ALL_MEMBERSHIPS_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}


		case userContstants.WITHDRAW_FUND_SUCCESS:
			return {
				...state,
				loading: false,
				withdrawls: {...state.withdrawls, withdraws: [...state.withdrawls.withdraws, payload]}
			}
		case userContstants.WITHDRAW_FUND_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}


		case userContstants.GET_ALL_WITHDRAWS_SUCCESS:
			return {
				...state,
				loading: false,
				withdrawls: payload
			}
		case userContstants.GET_ALL_WITHDRAWS_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

		case userContstants.USER_EARNING_HISTORY_SUCCESS:
			return {
				...state,
				loading: false,
				earningHistory: payload
			}
		case userContstants.USER_EARNING_HISTORY_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

		case userContstants.CREATE_SUPPORT_TICKET_SUCCESS:
			return {
				...state,
				loading: false,
				supportTickets: {...state.supportTickets, tickets: [...state.supportTickets.tickets, payload]}
			}
		case userContstants.CREATE_SUPPORT_TICKET_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

		case userContstants.GET_ALL_TICKET_SUCCESS:
			return {
				...state,
				loading: false,
				supportTickets: payload
			}
		case userContstants.GET_ALL_TICKET_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

		case userContstants.GET_ALL_REFERALS_SUCCESS:
			return {
				...state,
				loading: false,
				referals: payload
			}
		case userContstants.GET_ALL_REFERALS_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}



		case userContstants.GET_TICKET_BY_ID_SUCCESS:
			return {
				...state,
				loading: false,
				ticketDetail: payload,
				ticketReplies: [...state.ticketReplies, payload]
			}

			case userContstants.GET_TICKET_BY_ID_FAILED:
			return {
				...state,
				loading: false,
				error: payload
			}

			case userContstants.CREATE_TICKET_REPLY_SUCCESS:
				return {
					...state,
					loading: false,
					ticketReply: payload
				}

			case userContstants.CREATE_TICKET_REPLY_FAILED:
				return{
					...state,
					loading: false,
					error: payload
				}

				case userContstants.GET_TICKET_ALL_REPLIES_SUCCESS:
					return {
					  ...state,
					  loading: false,
					  ticketReplies: payload
					}

				case userContstants.GET_TICKET_ALL_REPLIES_FAILED:
					return {
						...state,
						loading: false,
						error: payload
					}

		default:
			return state;
	}
};
