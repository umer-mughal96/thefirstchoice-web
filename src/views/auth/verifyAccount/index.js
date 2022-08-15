import React, {useRef, useState} from "react";
import {NavLink, useHistory} from "react-router-dom";
// Chakra imports
import {
	Box,
	Button,
	Checkbox,
	Flex,
	FormControl,
	FormLabel,
	Heading,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Text,
	useColorModeValue,
} from "@chakra-ui/react";
// Custom components
import {HSeparator} from "components/separator/Separator";
import DefaultAuth from "layouts/auth/Default";
// Assets
import illustration from "assets/img/auth/auth.png";
import {FcGoogle} from "react-icons/fc";
import {MdOutlineRemoveRedEye} from "react-icons/md";
import {RiEyeCloseLine} from "react-icons/ri";
import {useDispatch} from "react-redux";
import {updatePassword} from "actions/auth";
import {activateAccount} from "../../../actions/auth";
import {useEffect} from "react";

const VerifyAccount = (props) => {
	const {children, illustrationBackground} = props;
	const dispatch = useDispatch();
	const history = useHistory()

	  const query = new URLSearchParams(props.location.search);
	  const token = query.get("token");

	  useEffect(()=>{
	    if(token != '')
	    dispatch(activateAccount(token, history));

	  },[token])






	const [toggleSidebar, setToggleSidebar] = useState(false);
	const authBg = useColorModeValue("white", "navy.900");
	document.documentElement.dir = "ltr";
	return (
		<DefaultAuth illustrationBackground={illustration} image={illustration}>
			<Flex
				maxW={{base: "100%", md: "max-content"}}
				w="100%"
				mx={{base: "auto", lg: "0px"}}
				me="auto"
				h="100%"
				alignItems="start"
				justifyContent="center"
				mb={{base: "30px", md: "60px"}}
				px={{base: "25px", md: "0px"}}
				mt={{base: "40px", md: "8vh"}}
				flexDirection="column"
			>

				<Flex
					zIndex="2"
					direction="column"
					w={{base: "100%", md: "420px"}}
					maxW="100%"
					background="transparent"
					borderRadius="15px"
					mx={{base: "auto", lg: "unset"}}
					me="auto"
					mb={{base: "20px", md: "auto"}}
				>

					<Text>
						Sending link shortly check your email ...
					</Text>
					<Text>
						Please verify your account !
					</Text>


					{/* <Flex
		flexDirection="column"
		justifyContent="center"
		alignItems="start"
		maxW="100%"
		mt="0px"
	  >
		<Text color={textColorDetails} fontWeight="400" fontSize="14px">
		  Not registered yet?
		  <NavLink to="/auth/sign-up">
			<Text
			  color={textColorBrand}
			  as="span"
			  ms="5px"
			  fontWeight="500"
			>
			  Create an Account
			</Text>
		  </NavLink>
		</Text>
	  </Flex> */}
				</Flex>
			</Flex>
		</DefaultAuth>
	);
};


export default VerifyAccount;
