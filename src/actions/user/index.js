import * as constants from "./constants";
import {getUserAccountService} from "services/user/user";
import {addUserFundService} from "services/user/user";
import {getAllUserFundService} from "services/user/user";
import {buyMembershipService} from "services/user/user";
import {getAllUserMembershipsService} from "services/user/user";
import {uploadProfileImageService} from "services/user/user";
import {updateAccountDetailsService} from "services/user/user";
import {userEarningHistoryService} from "services/user/user";
import {createSupportTicketService} from "services/user/user";
import {getAllSupportTicketService} from "services/user/user";
import {createWithdrawService} from "services/user/user";
import {getAllWithdrawService} from "services/user/user";
import {getAllReferalsService} from "services/user/user";
import {getMessage} from "services/user/user";
import { getUserTicketService } from "services/user/user";
import { replyTicketService } from "services/user/user";
import { getTicketAllRepliesService } from "services/user/user";


export const getUserAccount = () => async (dispatch) => {
	try {
		const res = await getUserAccountService()
		if (res.data.success == true) {
			dispatch({type: constants.GET_USER_SUCCESS, payload: res.data})
		}
	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.GET_USER_FAILED})
	}
};


export const addUserFund = (data, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.ADD_USER_FUND_REQUEST});
		const res = await addUserFundService(data)


		if (res.data.success == true) {
			toast({
				title: 'Funds Added',
				description: 'Your funds has been added Successfully',
				status: 'success',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
			dispatch({type: constants.ADD_USER_FUND_SUCCESS, payload: res.data.fund})
		}


	} catch (err) {
		console.log(err)
		toast({
			title: 'Funds Not Added',
			description: err.message,
			status: 'success',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.ADD_USER_FUND_FAILED})
	}
};


export const uploadUserProfileImage = (data, toast, cb) => async (dispatch) => {
	try {
		dispatch({type: constants.UPLOAD_PROPFILE_REQUEST});
		const res = await uploadProfileImageService(data)
		console.log("🚀 ~ file: index.js ~ line 68 ~ uploadUserProfileImage ~ res", res)

		if (res.data.success == true) {
			cb(res.data.success);
			toast({
				title: 'Profile Updated',
				description: 'You have successfully updated your profile!',
				status: 'success',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
			dispatch({type: constants.UPLOAD_PROPFILE_SUCCESS})
		}


	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.UPLOAD_PROPFILE_FAILED})
	}
};


export const updateAccountDetails = (data, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.UPDATE_ACCOUNNT_DETAILS_REQUEST});
		const res = await updateAccountDetailsService(data)
		console.log("🚀 ~ file: index.js ~ line 95 ~ updateAccountDetails ~ res", res)


		if (res.data.success == true) {
			dispatch({type: constants.UPDATE_ACCOUNNT_DETAILS_SUCCESS})
			toast({
				title: res.data.msg == 'Invalid Credentials!' ? 'Not Updated' : 'Profile Updated',
				description: res.data.msg,
				status: 'success',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
		}


	} catch (err) {
		toast({
			title: 'Profile Updated',
			description: 'Invalid Credentials',
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
		console.log("🚀 ~ file: auth.js ~ line 10 ~ updateAccountDetails ~ err", err)
		dispatch({type: constants.UPDATE_ACCOUNNT_DETAILS_FAILED})
	}
};

export const getAllUserFunds = (query, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_ALL_USER_FUND_REQUEST});
		const res = await getAllUserFundService(query)

		if (res.data.success == true) {
			dispatch({type: constants.GET_ALL_USER_FUND_SUCCESS, payload: res.data})
		}

	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.GET_ALL_USER_FUND_FAILED})
	}
};


export const getUserEarningHistory = (query, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.USER_EARNING_HISTORY_REQUEST});
		const res = await userEarningHistoryService(query)

		if (res.data.success == true) {
			dispatch({type: constants.USER_EARNING_HISTORY_SUCCESS, payload: res.data})
		}

	} catch (err) {
		console.log(err)
		dispatch({type: constants.USER_EARNING_HISTORY_FAILED})
	}
};


export const getAllSupportTickets = (query, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_ALL_TICKET_REQUEST});
		const res = await getAllSupportTicketService(query)
		if (res.data.success == true) {
			dispatch({type: constants.GET_ALL_TICKET_SUCCESS, payload: res.data})
		}

	} catch (err) {
		console.log(err)
		dispatch({type: constants.GET_ALL_TICKET_FAILED})
	}
};


export const getAnouncement = () => async (dispatch) => {
	try {
		const res = await getMessage()
		if (res.data.success == true) {
			dispatch({type: constants.GET_MESSAGE_SUCCESS, payload: res.data.anouncement[0]})
		}

	} catch (err) {
		console.log(err)
		dispatch({type: constants.GET_ALL_TICKET_FAILED})
	}
};



export const createSupportTicket = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.CREATE_SUPPORT_TICKET_REQUEST});
		const res = await createSupportTicketService(data)

		if (res.data.success == true) {
			dispatch({type: constants.CREATE_SUPPORT_TICKET_SUCCESS, payload: res.data.ticket})
		}

	} catch (err) {
		console.log(err)
		dispatch({type: constants.CREATE_SUPPORT_TICKET_FAILED})
	}
};


export const buyUserMembership = (data, toast, cb) => async (dispatch) => {
	try {
		dispatch({type: constants.BUY_MEMBERSHIP_REQUEST});
		const res = await buyMembershipService(data)

		if (res.data.success == true) {
			cb();
			dispatch({type: constants.BUY_MEMBERSHIP_SUCCESS, payload: res.data})
			toast({
				title: 'Membership!',
				description: res.data.msg,
				status: 'success',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
		}


	} catch (err) {
		console.log("🚀 ~ file: index.js ~ line 204 ~ buyUserMembership ~ err", err)
		cb();
		toast({
			title: 'Membership!',
			description: err.response.data.msg,
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.BUY_MEMBERSHIP_FAILED})
	}
};



export const getAllUserMemberships = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.BUY_MEMBERSHIP_REQUEST});
		const res = await getAllUserMembershipsService()


		if (res.data.success == true) {
			dispatch({type: constants.BUY_MEMBERSHIP_SUCCESS, payload: res.data})
		}


	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.BUY_MEMBERSHIP_FAILED})
	}
};

export const createWithdraw = (data, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.WITHDRAW_FUND_REQUEST});
		const res = await createWithdrawService(data);


		if (res.data.success == true) {
			dispatch({type: constants.WITHDRAW_FUND_SUCCESS, payload: res.data.withdraw})
			toast({
				title: 'Withdrawl Created',
				description: `You requested $${data.amount} for withdrawl .`,
				status: 'success',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
		}

	} catch (err) {
		toast({
			title: 'Withdrawl Denied',
			description: err.message,
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.WITHDRAW_FUND_FAILED})

	}
}


export const getAllWithdraws = (query, toast) => async (dispatch) => {
	try {
		const res = await getAllWithdrawService(query);
		if (res.data.success == true) {
			dispatch({type: constants.GET_ALL_WITHDRAWS_SUCCESS, payload: res.data})
		}

	} catch (err) {
		console.log(err.response.data.msg);
		dispatch({type: constants.GET_ALL_WITHDRAWS_FAILED})

	}
}


export const getAllReferals = () => async (dispatch) => {
	try {
		const res = await getAllReferalsService();


		if (res.data.success == true) {
			dispatch({type: constants.GET_ALL_REFERALS_SUCCESS, payload: res.data})
		}

	} catch (err) {
		console.log(err)
		dispatch({type: constants.GET_ALL_REFERALS_FAILED})

	}
}


export const getUserTicket = (id) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_TICKET_BY_ID_REQUEST})
		const query = `?id=${id}`
		const res = await getUserTicketService(query)
		console.log("🚀 ~ file: admin.js ~ line 279 ~ getUserAllTickets ~ res", res)
		if(res.data.success){
			dispatch({type: constants.GET_TICKET_BY_ID_SUCCESS, payload: res.data.ticket})
		}
		
	} catch (err) {
		dispatch({type: constants.GET_TICKET_BY_ID_FAILED, payload: err?.message})
		
	}
};

export const ticketReply = (data, toast) => async (dispatch) =>{
	try {
		dispatch({type: constants.CREATE_TICKET_REPLY_REQUEST})
		const res = await replyTicketService(data)
		console.log("🚀 ~ file: admin.js ~ line 294 ~ ticketReply ~ res", res)
		if(res.data.success){
			toast({
				title: 'Ticket Reply',
				description: 'Ticket replied successfully',
				status: "success",
				duration: 3000,
				isClosable: true,
				position: "top",
			  });
			  dispatch({type: constants.CREATE_TICKET_REPLY_SUCCESS, payload: res.data.reply})
		}
		
	} catch (err) {
		toast({
			title: 'Request Failed',
			description: err?.message,
			status: "error",
			duration: 3000,
			isClosable: true,
			position: "top",
		  });
		dispatch({type: constants.CREATE_TICKET_REPLY_FAILED, payload: err?.message})
	}
}


export const getTicketAllReplies = (ticketNumber) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_TICKET_ALL_REPLIES_REQUEST})
		const query = `?ticketNumber=${ticketNumber}`
		const res = await getTicketAllRepliesService(query)
		console.log("🚀 ~ file: admin.js ~ line 279 ~ getUserAllTicketsReplies ~ res", res)
		if(res.data.success){
			dispatch({type: constants.GET_TICKET_ALL_REPLIES_SUCCESS, payload: res.data.replies})
		}
		
	} catch (err) {
		dispatch({type: constants.GET_TICKET_ALL_REPLIES_FAILED, payload: err?.message})
		
	}
};