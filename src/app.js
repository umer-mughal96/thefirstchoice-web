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
import AdminLayout from "layouts/admin";
import RTLLayout from "layouts/rtl";
import { ChakraProvider } from "@chakra-ui/react";
import theme from "theme/theme";
import { init } from "utils/Socket";
import { useSelector } from "react-redux";
import axios from "axios";
import VerifyAccount from "views/auth/verifyAccount";
import PrivateRoute from "routes/private";

export const App = () => {
  const auth = useSelector((state) => state.Auth);
  axios.defaults.withCredentials = true;
  axios.defaults.baseURL = process.env.REACT_APP_BASE_URL;
  useEffect(() => {
    let skt = init();
    skt.on("userConnected", (msg) => {
      console.log("🚀 ~ file: app.js ~ line 17 ~ skt.on ~ msg", msg);
    });
  }, []);

  return (
    <ChakraProvider theme={theme}>
      <BrowserRouter>
        <Switch>
          <Route exact path={"/"} component={Landing} />
          <Route path={`/auth`} component={AuthLayout} />
          
              <PrivateRoute path={'/admin'}>
                <AdminLayout />
              </PrivateRoute>

          
          <Route path={`/activate`} component={VerifyAccount} />
        </Switch>
      </BrowserRouter>
    </ChakraProvider>
  );
};

export default App;
