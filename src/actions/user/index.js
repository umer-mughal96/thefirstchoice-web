import * as constants from "./constants";
import {SuccessNoty, ErrorNoty} from "utils/notifications";
import {getUserAccountService} from "services/admin/admin";
import {addUserFundService} from "services/admin/admin";
import {getAllUserFundService} from "services/admin/admin";
import {buyMembershipService} from "services/admin/admin";
import {getAllUserMembershipsService} from "services/admin/admin";
import {uploadProfileImageService} from "services/admin/admin";
import {updateAccountDetailsService} from "services/admin/admin";


export const getUserAccount = () => async (dispatch) => {
	try {
		dispatch({type: constants.GET_USER_REQUEST});
		const res = await getUserAccountService()
		console.log("🚀 ~ file: admin.js ~ line 10 ~ getUser ~ res", res)


		if (res.data.success == true) {
			const msg = 'Account Details Fetched Successfully'
			// SuccessNoty(msg)
			dispatch({type: constants.GET_USER_SUCCESS, payload: res.data})
		}


	} catch (err) {
		// ErrorNoty(err?.response?.data?.msg)
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.GET_USER_FAILED})
	}
};


export const addUserFund = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.ADD_USER_FUND_REQUEST});
		const res = await addUserFundService(data)
		console.log("🚀 ~ file: admin.js ~ line 10 ~ Addfund ~ res", res)


		if (res.data.success == true) {
			const msg = 'Fund Added Successfully'
			// SuccessNoty(msg)
			dispatch({type: constants.ADD_USER_FUND_SUCCESS, payload: res.data})
		}


	} catch (err) {
		// ErrorNoty(err?.response?.data?.msg)
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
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
			// SuccessNoty(msg)
			dispatch({type: constants.UPLOAD_PROPFILE_SUCCESS})
		}


	} catch (err) {
		// ErrorNoty(err?.response?.data?.msg)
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
			// SuccessNoty(msg)
			dispatch({type: constants.UPDATE_ACCOUNNT_DETAILS_SUCCESS})
		}


	} catch (err) {
		// ErrorNoty(err?.response?.data?.msg)
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.UPDATE_ACCOUNNT_DETAILS_FAILED})
	}
};

export const getAllUserFunds = () => async (dispatch) => {
	try {
		dispatch({type: constants.GET_ALL_USER_FUND_REQUEST});
		const res = await getAllUserFundService()
		console.log("🚀 ~ file: admin.js ~ line 10 ~ Addfund ~ res", res)


		if (res.data.success == true) {
			const msg = 'Funds Fetched Successfully'
			// SuccessNoty(msg)
			dispatch({type: constants.GET_ALL_USER_FUND_SUCCESS, payload: res.data})
		}


	} catch (err) {
		// ErrorNoty(err?.response?.data?.msg)
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.GET_ALL_USER_FUND_FAILED})
	}
};


export const buyUserMembership = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.BUY_MEMBERSHIP_REQUEST});
		const res = await buyMembershipService(data)
		console.log("🚀 ~ file: admin.js ~ line 10 ~ Addfund ~ res", res)


		if (res.data.success == true) {
			const msg = 'Sussessfull Buy Membership'
			// SuccessNoty(msg)
			dispatch({type: constants.BUY_MEMBERSHIP_SUCCESS, payload: res.data})
		}


	} catch (err) {
		// ErrorNoty(err?.response?.data?.msg)
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.BUY_MEMBERSHIP_FAILED})
	}
};



export const getAllUserMemberships = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.BUY_MEMBERSHIP_REQUEST});
		const res = await getAllUserMembershipsService()
		// console.log("🚀 ~ file: admin.js ~ line 10 ~ Addfund ~ res", res)


		if (res.data.success == true) {
			const msg = 'Sussessfull Buy Membership'
			// SuccessNoty(msg)
			dispatch({type: constants.BUY_MEMBERSHIP_SUCCESS, payload: res.data})
		}


	} catch (err) {
		// ErrorNoty(err?.response?.data?.msg)
		console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
		dispatch({type: constants.BUY_MEMBERSHIP_FAILED})
	}
};