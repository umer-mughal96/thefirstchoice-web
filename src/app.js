import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import "assets/css/App.css";
import { HashRouter, Route, Switch, Redirect } from "react-router-dom";
import Landing from "layouts/landing/index";
import AuthLayout from "layouts/auth";
import AdminLayout from "layouts/admin";
import RTLLayout from "layouts/rtl";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "theme/theme";
import { init } from "utils/Socket";
import { useSelector } from "react-redux";
import axios from "axios";
import VerifyAccount from "views/auth/verifyAccount";

export const App = () => {
  const auth = useSelector((state) => state.Auth);
  useEffect(() => {
    axios.defaults.withCredentials = true;
    axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;
    let skt = init();
    skt.on("userConnected", (msg) => {
      console.log("🚀 ~ file: app.js ~ line 17 ~ skt.on ~ msg", msg);
    });
  }, []);

  return (
    <ChakraProvider theme={theme}>
      <HashRouter>
        <Switch>
          <Route exact path={"/"} component={Landing} />
          <Route path={`/auth`} component={AuthLayout} />
          {auth.user?._id ? (
            <Route path={`/admin`} component={AdminLayout} />
          ) : (
            <Redirect from="/admin" to="/" />
          )}
          <Route path={`/rtl`} component={RTLLayout} />
          <Route path={`/activate`} component={VerifyAccount} />
        </Switch>
      </HashRouter>
    </ChakraProvider>
  );
};

export default App;
