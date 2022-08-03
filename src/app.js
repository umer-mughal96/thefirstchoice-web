import React, {useEffect} from "react";
import ReactDOM from "react-dom";
import "assets/css/App.css";
import {HashRouter, Route, Switch, Redirect} from "react-router-dom";
import Landing from "layouts/landing/index";
import AuthLayout from "layouts/auth";
import AdminLayout from "layouts/admin";
import RTLLayout from "layouts/rtl";
import {ChakraProvider, SkeletonText} from "@chakra-ui/react";
import theme from "theme/theme";
import {init} from "utils/Socket";
import store, {persistor} from "./store";
import {Provider} from "react-redux";
import {PersistGate} from "redux-persist/integration/react";

export const App = () => {
<<<<<<< HEAD
  useEffect(()=>{
    let skt = init();
    skt.on("userConnected", (msg) => {
      console.log("🚀 ~ file: app.js ~ line 17 ~ skt.on ~ msg", msg)
    }); 
  })
=======
	useEffect(() => {
		let skt = init();
		skt.on("userConnected", (msg) => {
			console.log("🚀 ~ file: app.js ~ line 17 ~ skt.on ~ msg", msg)
			// skt.emit("info", 'user')
		});
	})
>>>>>>> 7903710edc72e8fb7d6bd9be41d33c006955040e

	return (
		<ChakraProvider theme={theme}>
			<Provider store={store}>
				<PersistGate persistor={persistor}>
					<HashRouter>
						<Switch>
							<Route exact path={"/"} component={Landing} />
							<Route path={`/auth`} component={AuthLayout} />
							<Route path={`/admin`} component={AdminLayout} />
							<Route path={`/rtl`} component={RTLLayout} />
							<Redirect from="/" to="/admin" />
						</Switch>
					</HashRouter>
				</PersistGate>
			</Provider>
		</ChakraProvider>
	);
};

export default App;
