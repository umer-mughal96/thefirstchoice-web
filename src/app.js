import React, {useEffect} from "react";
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
import {ChakraProvider} from "@chakra-ui/react";
import theme from "theme/theme";
import {init} from "utils/Socket";
import {useDispatch, useSelector} from "react-redux";
import axios from "axios";
import VerifyAccount from "views/auth/verifyAccount";
import PrivateRoute from "routes/private";
import {status} from 'actions/auth';
import {getMe} from 'actions/auth/';
import {successNotification} from "./utils/notifications";

export const App = () => {
	const {isLoggedIn} = useSelector(s => s.Auth);
	axios.defaults.withCredentials = true;
	axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;
	const dispatch = useDispatch();
	useEffect(() => {
		// let skt = init();
		// skt.on("userConnected", (msg) => {
		// 	console.log("🚀 ~ file: app.js ~ line 17 ~ skt.on ~ msg", msg);
		// });

		if(isLoggedIn){
			dispatch(getMe())
			dispatch(status())
			setInterval(() =>{
				dispatch(status())
			},60000)
		}
	}, [isLoggedIn]);
	

	return (
		<ChakraProvider theme={theme}>
			<BrowserRouter>
				<Switch>
					<Route exact path={"/"} component={Landing} />
					<Route path={`/auth`}  render={() => (isLoggedIn ? <Redirect to="/user/default" /> : <AuthLayout />)} />
					<PrivateRoute path={'/user'} component={UserLayout} />
					<Route path={`/activate`} component={VerifyAccount} />
				</Switch>
			</BrowserRouter>
		</ChakraProvider>
	);
};

export default App;
