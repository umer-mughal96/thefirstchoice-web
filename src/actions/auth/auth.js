import * as constants from "./constants";
import axios from "axios";



export const registerUser = (data) => async (dispatch) => {
	try {
		dispatch({type: constants.REGISTER_USER_LOADING});
	} catch (err) {
    console.log("🚀 ~ file: auth.js ~ line 10 ~ registerUser ~ err", err)
	}
};


