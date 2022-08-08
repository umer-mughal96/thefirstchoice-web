import React from "react";

import { Icon } from "@chakra-ui/react";
import {
  MdBarChart,
  MdPerson,
  MdHome,
  MdLock,
  MdOutlineShoppingCart,
} from "react-icons/md";

// Admin Imports
import MainDashboard from "views/admin/default";
import AddFunds from "views/admin/marketplace";
import Profile from "views/admin/profile";
import DataTables from "views/admin/dataTables";
import RTL from "views/admin/rtl";
import Membership from "views/admin/membership";
import EarningHistory from "views/admin/earninghHistory";

// Auth Imports
import SignInCentered from "views/auth/signIn";
import SignUpCentered from "views/auth/signUp";
import ForgetPassword from "views/auth/forgetPassword";
import ChangePassword from "views/auth/changePasword";
import Referals from "views/admin/referals";
import Withdraw from "views/admin/withdraw";
import Timeline from "views/admin/timeline";
import UserSupport from "views/admin/userSupport";


const routes = [
  {
    name: "Main Dashboard",
    layout: "/admin",
    path: "/default",
    icon: <Icon as={MdHome} width='20px' height='20px' color='inherit' />,
    component: MainDashboard,
  },
  {
    name: "Add Funds",
    layout: "/admin",
    path: "/add-funds",
    icon: (
      <Icon
        as={MdOutlineShoppingCart}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: AddFunds,
    secondary: true,
  },
  {
    name: "Membership",
    layout: "/admin",
    path: "/membership",
    icon: (
      <Icon
        as={MdOutlineShoppingCart}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: Membership,
    secondary: true,
  },
  {
    name: "Earning History",
    layout: "/admin",
    path: "/eaning-history",
    icon: (
      <Icon
        as={MdOutlineShoppingCart}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: EarningHistory,
    secondary: true,
  },
  {
    name: "Referals",
    layout: "/admin",
    path: "/referals",
    icon: (
      <Icon
        as={MdOutlineShoppingCart}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: Referals,
    secondary: true,
  },
  {
    name: "Withdraw",
    layout: "/admin",
    path: "/withdraw",
    icon: (
      <Icon
        as={MdOutlineShoppingCart}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: Withdraw,
    secondary: true,
  },
  {
    name: "User Support",
    layout: "/admin",
    path: "/uaer-support",
    icon: (
      <Icon
        as={MdOutlineShoppingCart}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: UserSupport,
    secondary: true,
  },
  {
    name: "Timeline",
    layout: "/admin",
    path: "/timeline",
    icon: (
      <Icon
        as={MdOutlineShoppingCart}
        width='20px'
        height='20px'
        color='inherit'
      />
    ),
    component: Timeline,
    secondary: true,
  }
  ,
  {
    name: "Data Tables",
    layout: "/admin",
    icon: <Icon as={MdBarChart} width='20px' height='20px' color='inherit' />,
    path: "/data-tables",
    component: DataTables,
  },
  {
    name: "Profile",
    layout: "/admin",
    path: "/profile",
    icon: <Icon as={MdPerson} width='20px' height='20px' color='inherit' />,
    component: Profile,
  },
  {
    name: "Sign In",
    layout: "/auth",
    path: "/sign-in",
    icon: <Icon as={MdLock} width='20px' height='20px' color='inherit' />,
    component: SignInCentered,
  },
  {
    name: "Sign Up",
    layout: "/auth",
    path: "/sign-up",
    icon: <Icon as={MdLock} width='20px' height='20px' color='inherit' />,
    component: SignUpCentered,
  },
  {
    name: "Recover Your Email",
    layout: "/auth",
    path: "/forgot-password",
    icon: <Icon as={MdLock} width='20px' height='20px' color='inherit' />,
    component: ForgetPassword,
  },
  {
    name: "Change Password",
    layout: "/auth",
    path: "/change-password",
    icon: <Icon as={MdLock} width='20px' height='20px' color='inherit' />,
    component: ChangePassword,
  },
  {
    name: "Verify Account",
    layout: "/auth",
    path: "/activate",
    icon: <Icon as={MdLock} width='20px' height='20px' color='inherit' />,
    component: ChangePassword,
  }
  ,
  {
    name: "RTL Admin",
    layout: "/rtl",
    path: "/rtl-default",
    icon: <Icon as={MdHome} width='20px' height='20px' color='inherit' />,
    component: RTL,
  },
];

export default routes;
