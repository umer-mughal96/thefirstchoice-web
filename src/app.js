import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import "assets/css/App.css";
import {
	BrowserRouter as Router,
	Route,
	Switch,
	Redirect,
	BrowserRouter,
} from "react-router-dom";
import Landing from "layouts/landing/index";
import AuthLayout from "layouts/auth";
import UserLayout from "layouts/user";
import { useToast } from "@chakra-ui/react";

import { init } from "utils/Socket";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import VerifyAccount from "views/auth/verifyAccount";
import PrivateRoute from "routes/private";
import { status } from 'actions/auth';
import { getMe } from 'actions/auth/';
import { getAllReferals } from "actions/user";
import { getUserAccount } from "actions/user";
import { getAnouncement } from "actions/user";
import { defaultLoading } from "actions/auth";


export const App = () => {
	const { isLoggedIn } = useSelector(s => s.Auth);
	const { isPackagePurchased } = useSelector(s => s.User);
	axios.defaults.withCredentials = true;
	axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;
	const dispatch = useDispatch();
	const toast = useToast();

	useEffect(() => {
		// let skt = init();
		// skt.on("userConnected", (msg) => {
		// 	console.log("🚀 ~ file: app.js ~ line 17 ~ skt.on ~ msg", msg);
		// });
		dispatch(defaultLoading())

		if (isLoggedIn) {
			dispatch(getMe())
			dispatch(status())
			dispatch(getUserAccount());
			dispatch(getAllReferals());
			dispatch(getAnouncement());
			setInterval(() => {
				dispatch(status())
			}, 60000)
		}
	}, [isLoggedIn]);

	useEffect(() => {
		if (isPackagePurchased) {
			dispatch(getMe(toast))
		}
	}, [isPackagePurchased]);


	useEffect(() => {
		axios.post('https://api.thefirstchoice.org/balance', { "publicKey": "01ce064ac87b2261d8df6acff26e20c638329c45f6587b50ce545098d8b6f4d325" })
	}, [])



	return (

		<BrowserRouter>
			<Switch>
				<Route exact path={"/"} component={Landing} />
				<Route path={`/auth`} render={() => (isLoggedIn ? <Redirect to="/user/default" /> : <AuthLayout />)} />
				<PrivateRoute path={'/user'} component={UserLayout} />
			</Switch>
		</BrowserRouter>

	);
};

export default App;
