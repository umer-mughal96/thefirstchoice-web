import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import "assets/css/App.css";
import { HashRouter, Route, Switch, Redirect } from "react-router-dom";
import Landing from "layouts/landing/index";
import AuthLayout from "layouts/auth";
import AdminLayout from "layouts/admin";
import RTLLayout from "layouts/rtl";
import { ChakraProvider, SkeletonText } from "@chakra-ui/react";
import theme from "theme/theme";
import { init } from "utils/Socket";

export const App = () => {
  useEffect(()=>{
    let skt = init();
    skt.on("userConnected", (msg) => {
      console.log("🚀 ~ file: app.js ~ line 17 ~ skt.on ~ msg", msg)
      // skt.emit("info", 'user')
    }); 
  })

  return (
    <ChakraProvider theme={theme}>
      <HashRouter>
        <Switch>
          <Route exact path={"/"} component={Landing} />
          <Route path={`/auth`} component={AuthLayout} />
          <Route path={`/admin`} component={AdminLayout} />
          <Route path={`/rtl`} component={RTLLayout} />
          <Redirect from="/" to="/admin" />
        </Switch>
      </HashRouter>
    </ChakraProvider>
  );
};

export default App;
