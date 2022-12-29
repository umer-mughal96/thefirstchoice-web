import React from "react";
import ReactDOM from "react-dom";
import "assets/css/App.css";
import {Provider} from "react-redux";
import store, {persistor} from "./store";
import {PersistGate} from "redux-persist/integration/react";
import App from "./app.js";
import theme from "theme/theme";
import {ChakraProvider} from "@chakra-ui/react";

ReactDOM.render(
	<Provider store={store}>
		<PersistGate persistor={persistor}>
			<ChakraProvider theme={theme}>
				{/* <App /> */}
			</ChakraProvider>
		</PersistGate>
	</Provider>,
	document.getElementById("root")
);
