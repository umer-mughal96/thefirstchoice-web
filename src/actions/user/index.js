import * as constants from "./constants";
import {getUserAccountService} from "services/user/user";
import {addUserFundService} from "services/user/user";
import {getAllUserFundService} from "services/user/user";
import {buyMembershipService} from "services/user/user";
import {getAllUserMembershipsService} from "services/user/user";
import {uploadProfileImageService} from "services/user/user";
import {updateAccountDetailsService} from "services/user/user";
import { userEarningHistoryService } from "services/user/user";
import { createSupportTicketService } from "services/user/user";
import { getAllSupportTicketService } from "services/user/user";
import { createWithdrawService } from "services/user/user";
import { getAllWithdrawService } from "services/user/user";
import { getAllReferalsService } from "services/user/user";


export const getUserAccount = () => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USER_REQUEST});
		const res = await getUserAccountService()
		console.log("🚀 ~ file: admin.js ~ line 10 ~ getUser ~ res", res)


		if (res.data.success == true) {
			const msg = 'Account Details Fetched Successfully'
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
		console.log("🚀 ~ file: admin.js ~ line 10 ~ Addfund ~ res", res)


		if (res.data.success == true) {
			toast({
				title: 'Funds Added',
				description: 'Your funds has been added Successfully',
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
			dispatch({type: constants.ADD_USER_FUND_SUCCESS, payload: res.data})
		}


	} catch (err) {
		toast({
			title: 'Funds Not Added',
			description: err.message,
			status: 'success',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.ADD_USER_FUND_FAILED})
	}
};

export const uploadUserProfileImage = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.UPLOAD_PROPFILE_REQUEST});
		const res = await uploadProfileImageService(data)
		console.log("🚀 ~ file: admin.js ~ line 10 ~ Addfund ~ res", res)


		if (res.data.success == true) {
			const msg = 'Fund Added Successfully'
			dispatch({type: constants.UPLOAD_PROPFILE_SUCCESS})
		}


	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.UPLOAD_PROPFILE_FAILED})
	}
};


export const updateAccountDetails = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.UPDATE_ACCOUNNT_DETAILS_REQUEST});
		const res = await updateAccountDetailsService(data)
		console.log("🚀 ~ file: admin.js ~ line 10 ~ Addfund ~ res", res)


		if (res.data.success == true) {
			const msg = 'Fund Added Successfully'
			dispatch({type: constants.UPDATE_ACCOUNNT_DETAILS_SUCCESS})
		}


	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.UPDATE_ACCOUNNT_DETAILS_FAILED})
	}
};

export const getAllUserFunds = (query, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_ALL_USER_FUND_REQUEST});
		const res = await getAllUserFundService(query)        

		if(res.data.success == true){
			dispatch({type: constants.GET_ALL_USER_FUND_SUCCESS, payload: res.data})
			toast({
				title: 'Funds Fetched',
				description: `You have got your funds list!`,
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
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
		console.log('earning History', res.data)     

		if(res.data.success == true){
			dispatch({type: constants.USER_EARNING_HISTORY_SUCCESS, payload: res.data})
			toast({
				title: 'Earning History',
				description: `You have got your earning History!`,
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
		}

	} catch (err) {
		dispatch({type: constants.USER_EARNING_HISTORY_FAILED})
	}
};


export const getAllSupportTickets = (query, toast) => async (dispatch) => {
	try {
		dispatch({type: constants.GET_ALL_TICKET_REQUEST});
		const res = await getAllSupportTicketService(query)   
		console.log('get all support tickets', res.data)     

		if(res.data.success == true){
			dispatch({type: constants.GET_ALL_TICKET_SUCCESS, payload: res.data})
			toast({
				title: 'Tickets Fetched',
				description: `You have got your support tickets!`,
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
		}

	} catch (err) {
		dispatch({type: constants.GET_ALL_TICKET_FAILED})
	}
};


export const createSupportTicket = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.CREATE_SUPPORT_TICKET_REQUEST});
		const res = await createSupportTicketService(data)   
		console.log('create support ticket', res.data)     

		if(res.data.success == true){
			dispatch({type: constants.CREATE_SUPPORT_TICKET_SUCCESS})
		}

	} catch (err) {
		dispatch({type: constants.CREATE_SUPPORT_TICKET_FAILED})
	}
};


export const buyUserMembership = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.BUY_MEMBERSHIP_REQUEST});
		const res = await buyMembershipService(data)
		console.log("🚀 ~ file: admin.js ~ line 10 ~ Addfund ~ res", res)


		if (res.data.success == true) {
			const msg = 'Sussessfull Buy Membership'
			dispatch({type: constants.BUY_MEMBERSHIP_SUCCESS, payload: res.data})
		}


	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.BUY_MEMBERSHIP_FAILED})
	}
};



export const getAllUserMemberships = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.BUY_MEMBERSHIP_REQUEST});
		const res = await getAllUserMembershipsService()


		if (res.data.success == true) {
			const msg = 'Sussessfull Buy Membership'
			dispatch({type: constants.BUY_MEMBERSHIP_SUCCESS, payload: res.data})
		}


	} catch (err) {
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.BUY_MEMBERSHIP_FAILED})
	}
};

export const createWithdraw = (data, toast) => async(dispatch) =>{
	try {
		dispatch({type: constants.WITHDRAW_FUND_REQUEST});
		const res = await createWithdrawService(data);
		console.log('create withdraw service', res)


		if (res.data.success == true) {
			dispatch({type: constants.WITHDRAW_FUND_SUCCESS, payload: res.data})
			toast({
				title: 'Withdrawl Created',
				description: `You requested $${data.amount} for withdrawl .`,
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
		}
		
	} catch (err) {
		toast({
			title: 'Withdrawl Denied',
			description: err.message,
			status: 'error',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.WITHDRAW_FUND_FAILED})
		
	}
}


export const getAllWithdraws = (query, toast) => async(dispatch) =>{
	try {
		dispatch({type: constants.GET_ALL_WITHDRAWS_REQUEST});
		const res = await getAllWithdrawService(query);
		console.log('get all withdraw service', res)


		if (res.data.success == true) {
			dispatch({type: constants.GET_ALL_WITHDRAWS_SUCCESS, payload: res.data})
			toast({
				title: 'Withdrawls Fetched',
				description: 'You have got your withdrawl list!',
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
		}
		
	} catch (err) {
		toast({
			title: 'Withdrawl Denied',
			description: err,
			status: 'error',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.GET_ALL_WITHDRAWS_FAILED})
		
	}
}


export const getAllReferals = (toast) => async(dispatch) =>{
	try {
		dispatch({type: constants.GET_ALL_REFERALS_REQUEST});
		const res = await getAllReferalsService();
		console.log('get all referal list', res)


		if (res.data.success == true) {
			dispatch({type: constants.GET_ALL_REFERALS_SUCCESS, payload: res.data})
			toast({
				title: 'Referals Fetched',
				description: 'You have got your Referal list!',
				status: 'success',
				duration: 6000,
				isClosable: true,
				position: 'top'
			})
		}
		
	} catch (err) {
		toast({
			title: 'Referals Denied',
			description: err,
			status: 'error',
			duration: 6000,
			isClosable: true,
			position: 'top'
		})
		dispatch({type: constants.GET_ALL_REFERALS_FAILED})
		
	}
}