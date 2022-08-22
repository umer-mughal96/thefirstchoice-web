import React, { useEffect, useState } from "react";
import { NavLink, useHistory } from "react-router-dom";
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
  Stack,
  HStack,
  useToast,
} from "@chakra-ui/react";
// Custom components
import { HSeparator } from "components/separator/Separator";
import DefaultAuth from "layouts/auth/Default";
// Assets
import illustration from "assets/img/auth/auth.png";
import { FcGoogle } from "react-icons/fc";
import { MdOutlineRemoveRedEye } from "react-icons/md";
import { RiEyeCloseLine } from "react-icons/ri";
import CountryList from "./component/CountryList";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "actions/auth";
import SidebarBrand from "components/sidebar/components/Brand";

const SignUp = (props) => {
  // Chakra color mode
  const textColor = useColorModeValue("navy.700", "white");
  const textColorSecondary = "gray.400";
  const textColorDetails = useColorModeValue("navy.700", "secondaryGray.600");
  const textColorBrand = useColorModeValue("brand.500", "white");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const googleBg = useColorModeValue("secondaryGray.300", "whiteAlpha.200");
  const googleText = useColorModeValue("navy.700", "white");
  const toast = useToast();
  const googleHover = useColorModeValue(
    { bg: "gray.200" },
    { bg: "whiteAlpha.300" }
  );
  const googleActive = useColorModeValue(
    { bg: "secondaryGray.300" },
    { bg: "whiteAlpha.200" }
  );
  const [show, setShow] = React.useState(false);
  const handleClick = () => setShow(!show);

  const query = new URLSearchParams(props.location.search);

  const refUserName = query.get("ref");

  const [countryName, setCountryName] = useState("");

  const [dataObj, setDataObj] = useState({
    fullName: "",
    username: "",
    email: "",
    phoneNumber: "",
    password: "",
    confirmpassword: "",
    country: countryName,
  });


  const {fullName ,username , email,phoneNumber , password , confirmpassword , country} = dataObj;
  const [referralUsername, setReferralUsername] = useState(refUserName);
  const regex =
  /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  const handler = (obj) => {
    setDataObj({ ...dataObj, country: obj.label });
  };

  const changeHandler = (e) => {
    setDataObj({ ...dataObj, [e.target.name]: e.target.value });
  };

  const auth = useSelector((state) => state.Auth);

  const dispatch = useDispatch();
  const history = useHistory();

  useEffect(() => {
    if (refUserName) setDataObj({...dataObj , referralUsername : referralUsername});
  }, [refUserName]);



  const submitHandler = () => {
    if(!refUserName){
      return toast({
        title: 'Referral',
        description: 'Referral required.',
        status: 'error',
        duration: 3000,
        isClosable: true,
        position: 'top'
      })
    }
	if(!fullName){
		return toast({
			title: 'Name',
			description: 'Name required.',
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
	}
  if(!username){
		return toast({
			title: 'Username',
			description: 'Username required.',
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
	}
	
	if(!regex.test(email)){
		return toast({
			title: 'Email',
			description: 'Invalid email.',
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
	}
  if(password.length < 6){
    return toast({
      title: 'Password',
      description: 'Paswword length must be greater than 6!',
      status: 'error',
      duration: 3000,
      isClosable: true,
      position: 'top'
    })
  }
	if(password != confirmpassword){
		return toast({
			title: 'Password',
			description: 'Password does not match.',
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
	}

	
    if (referralUsername && dataObj.password === dataObj.confirmpassword) {
      dispatch(registerUser(dataObj, history, toast));
    }
  };

  return (
    <DefaultAuth illustrationBackground={illustration} image={illustration}>
      <Flex
        maxW={{ base: "100%", md: "max-content" }}
        w="100%"
        mx={{ base: "auto", lg: "0px" }}
        me="auto"
        minh="167vh"
        alignItems="flex-start"
        justifyContent="center"
        mb={{ base: "30px", md: "60px" }}
        px={{ base: "25px", md: "0px" }}
        mt={{ base: "40px", md: "6vh" }}
        flexDirection="column"
      >
        <Box me="auto" mb={6}>
          <Heading color={textColor} fontSize="36px" mb="10px">
            Sign Up
          </Heading>
        </Box>
        <Stack
          zIndex="2"
          direction="column"
          w={{ base: "100%", md: "420px" }}
          maxW="100%"
          background="transparent"
          borderRadius="15px"
          mx={{ base: "auto", lg: "unset" }}
          me="auto"
          mb={{ base: "20px", md: "auto" }}
          h={"800px"}
        >
          <FormControl flexDirection={"column"}>
            <FormLabel
              display="flex"
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              mb="8px"
            >
              Full Name<Text color={brandStars}>*</Text>
            </FormLabel>
            <Input
              isRequired={true}
              variant="auth"
              fontSize="sm"
              ms={{ base: "0px", md: "0px" }}
              type="fullName"
              name="fullName"
              placeholder="Full Name"
              mb="24px"
              fontWeight="500"
              size="lg"
              onChange={changeHandler}
            />

            <FormLabel
              display="flex"
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              mb="8px"
            >
              Username<Text color={brandStars}>*</Text>
            </FormLabel>
            <Input
              isRequired={true}
              variant="auth"
              fontSize="sm"
              ms={{ base: "0px", md: "0px" }}
              type="username"
              name="username"
              placeholder="Username"
              mb="24px"
              fontWeight="500"
              size="lg"
              onChange={changeHandler}
            />

            <FormLabel
              display="flex"
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              mb="8px"
            >
              Email<Text color={brandStars}>*</Text>
            </FormLabel>
            <Input
              isRequired={true}
              variant="auth"
              fontSize="sm"
              ms={{ base: "0px", md: "0px" }}
              type="email"
              name="email"
              placeholder="mail@simmmple.com"
              mb="24px"
              fontWeight="500"
              size="lg"
              onChange={changeHandler}
            />

            <FormLabel
              display="flex"
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              mb="8px"
            >
              Phone Number<Text color={brandStars}>*</Text>
            </FormLabel>
            <Input
              isRequired={true}
              variant="auth"
              fontSize="sm"
              ms={{ base: "0px", md: "0px" }}
              type="number"
              name="phoneNumber"
              placeholder="Phone Number"
              mb="24px"
              fontWeight="500"
              size="lg"
              onChange={changeHandler}
            />

            <FormLabel
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              display="flex"
            >
              Password<Text color={brandStars}>*</Text>
            </FormLabel>
            <InputGroup size="md">
              <Input
                isRequired={true}
                fontSize="sm"
                placeholder="Password"
                name="password"
                mb="24px"
                size="lg"
                type={show ? "text" : "password"}
                variant="auth"
                onChange={changeHandler}
              />
              <InputRightElement display="flex" alignItems="center" mt="4px">
                <Icon
                  color={textColorSecondary}
                  _hover={{ cursor: "pointer" }}
                  as={show ? RiEyeCloseLine : MdOutlineRemoveRedEye}
                  onClick={handleClick}
                />
              </InputRightElement>
            </InputGroup>

            <FormLabel
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              display="flex"
            >
              Confirm Password<Text color={brandStars}>*</Text>
            </FormLabel>
            <InputGroup size="md">
              <Input
                isRequired={true}
                fontSize="sm"
                placeholder="Confirm Password"
                name="confirmpassword"
                mb="24px"
                size="lg"
                type={show ? "text" : "password"}
                variant="auth"
                onChange={changeHandler}
              />
              <InputRightElement display="flex" alignItems="center" mt="4px">
                <Icon
                  color={textColorSecondary}
                  _hover={{ cursor: "pointer" }}
                  as={show ? RiEyeCloseLine : MdOutlineRemoveRedEye}
                  onClick={handleClick}
                />
              </InputRightElement>
            </InputGroup>

            <FormLabel
              display="flex"
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              mb="8px"
            >
              Select Country<Text color={brandStars}>*</Text>
            </FormLabel>

            <CountryList handler={handler} />

            <FormLabel
              display="flex"
              ms="4px"
              fontSize="sm"
              fontWeight="500"
              color={textColor}
              mb="8px"
            >
              Referal Username<Text color={brandStars}>*</Text>
            </FormLabel>
            <Input
              isRequired={true}
              isDisabled
              variant="auth"
              fontSize="sm"
              ms={{ base: "0px", md: "0px" }}
              placeholder="Referal Username"
              mb="24px"
              fontWeight="500"
              size="lg"
              value={refUserName}
            />
            <Flex justifyContent="space-between" align="center" mb="24px">
              <FormControl display="flex" alignItems="center">
                <Checkbox
                  id="remember-login"
                  colorScheme="brandScheme"
                  me="10px"
                />
                <FormLabel
                  htmlFor="remember-login"
                  mb="0"
                  fontWeight="normal"
                  color={textColor}
                  fontSize="sm"
                >
                  Keep me logged in
                </FormLabel>
              </FormControl>
              <NavLink to="/auth/forgot-password">
                <Text
                  color={textColorBrand}
                  fontSize="sm"
                  w="124px"
                  fontWeight="500"
                >
                  Forgot password?
                </Text>
              </NavLink>
            </Flex>
            <Button
              isLoading={auth.loading}
              loadingText="Sign Up"
              fontSize="sm"
              variant="brand"
              fontWeight="500"
              w="100%"
              h="50"
              mb="24px"
              onClick={submitHandler}
            >
              Sign Up
            </Button>
          </FormControl>
          <Flex
            flexDirection="column"
            justifyContent="center"
            alignItems="start"
            maxW="100%"
            mt="0px"
          >
            <Text color={textColorDetails} fontWeight="400" fontSize="14px">
              Already have an account?
              <NavLink to="/auth/sign-in">
                <Text
                  color={textColorBrand}
                  as="span"
                  ms="5px"
                  fontWeight="500"
                >
                  Login Now
                </Text>
              </NavLink>
            </Text>
          </Flex>
        </Stack>
      </Flex>
    </DefaultAuth>
  );
};

export default SignUp;
