import {
	Avatar,
	Button,
	FormControl,
	FormLabel,
	HStack,
	Image,
	Input,
	InputGroup,
	Stack,
	Text,
	useColorModeValue,
	VStack,
	WrapItem,
	useToast
  } from "@chakra-ui/react";
  import { updateAccountDetails } from "actions/user";
  import { uploadUserProfileImage } from "actions/user";
  import React from "react";
  import { useEffect } from "react";
  import { useState } from "react";
  import { useDispatch, useSelector } from "react-redux";
  var S3 = require("aws-sdk/clients/s3");
  
  const EditProfile = () => {
	const chooseTextColor = useColorModeValue("#1B254B", "white");
	const textColor = useColorModeValue("navy.700", "white");
	const bgColor = useColorModeValue("white", "navy.800");
	const bgField = useColorModeValue("#F4F7FE", "navy.700");
	const bg = useColorModeValue("#F4F7FE", "#1B254B");
	const dispatch = useDispatch();
	const s3bucket = new S3({
	  accessKeyId: process.env.REACT_APP_AWS_ACCESS_KEY_ID,
	  secretAccessKey: process.env.REACT_APP_AWS_SECRET_KEY,
	  region: process.env.REACT_APP_AWS_REGION,
	  successActionStatus: 201,
	});
	const toast = useToast()
	
	// const [userProfileImage, setUserProfileImage] = useState();
  
	const [selectedFile, setSelectedFile] = useState(null);
    console.log("🚀 ~ file: EditProfile.js ~ line 39 ~ EditProfile ~ selectedFile", selectedFile)
	
	const handleFileInput = (e) => {
		const params = {
		  Bucket: "firstchoice-profile",
		  Key: e.target.files[0].name,
		  Body: e.target.files[0],
		  ContentType: e.target.files[0].type,
		  ACL: "public-read",
		  region: "ap-south-1",
		  successActionStatus: 201,
		};
		s3bucket.upload(params, (err, data) => {
		  if (err) {
			console.log(err);
			return;
		  }
		  if (data?.Location) {
			  setSelectedFile(data.Location)
			dispatch(uploadUserProfileImage({profileImage: data.Location}, toast))
		  }
		});
	  }
	  
  
	const { loading, user } = useSelector((state) => state.Auth);
	const [formData, setFormData] = useState({
	  fullName: "",
	  phoneNumber: "",
	});
  
	console.log("user profile Image", user?.profileImage);
  
	const changeHandler = (e) => {
	  setFormData({ ...formData, [e.target.name]: e.target.value });
	};


	const submitHandler = () => {
		if(formData.fullName != user?.fullName || formData.phoneNumber != user?.phoneNumber){
			toast({
				title: 'Profile Updated',
				description: 'You have successfully update your profile',
				status: 'success',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
		dispatch(updateAccountDetails(formData));
	
	}else {
		toast({
			title: 'Not Updated',
			description: 'Nothing to update',
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
	}
	};
	
	
	
	useEffect(() => {
		if (user) {
			setFormData({
				...formData,
				fullName: user.fullName,
				phoneNumber: user.phoneNumber,
			});
	  }
	}, [user]);
	return (
	  <HStack width={"100%"} spacing={6} alignItems={"flex-start"}>
		<Stack
		  direction="column"
		  w={{ base: "100%" }}
		  background={bgColor}
		  borderRadius="20px"
		  p={"10px"}
		  alignItems={"flex-start"}
		  spacing={4}
		>
		  <HStack spacing={6}>
			<WrapItem>
			  <Avatar size="xl" name={user?.fullName} src={selectedFile == null ? user?.profileImage : selectedFile} />
			</WrapItem>
			<VStack alignItems={"flex-start"}>
			  <label htmlFor="myImage" style={{color: chooseTextColor, borderRadius: '14px', padding: '10px', background: bg, cursor: 'pointer'}}>Upload Image</label>
			<Input type="file" style={{display: 'none'}} id={'myImage'} onChange={handleFileInput}/>
  
			  <Text
				color={textColor}
				fontSize="14px"
				fontWeight="500"
				lineHeight="100%"
			  >
				Allowed JPG or PNG. Max size of 2 MB
			  </Text>
			</VStack>
		  </HStack>
		  <FormControl flexDirection={"column"} pt={2}>
			<Stack direction={{ base: "column", md: "row" }} width={"100%"}>
			  <VStack
				width={{ base: "100%", md: "50%" }}
				alignItems={"flex-start"}
			  >
				<FormLabel
				  display="flex"
				  ms="4px"
				  fontSize="sm"
				  fontWeight="500"
				  color={textColor}
				  name="username"
				>
				  Username
				</FormLabel>
				<InputGroup
				  display={"flex"}
				  flexDirection={"row"}
				  alignItems={"center"}
				>
				  <Input
					isRequired={true}
					isDisabled
					variant="auth"
					fontSize="sm"
					ms={{ base: "0px", md: "0px" }}
					type="name"
					name="username"
					placeholder={user?.username}
					mb="24px"
					fontWeight="500"
					size="lg"
					bg={bgField}
				  />
				</InputGroup>
			  </VStack>
  
			  <VStack
				width={{ base: "100%", md: "50%" }}
				alignItems={"flex-start"}
			  >
				<FormLabel
				  display="flex"
				  ms="4px"
				  fontSize="sm"
				  fontWeight="500"
				  color={textColor}
				  name="email"
				>
				  Email
				</FormLabel>
				<InputGroup
				  display={"flex"}
				  flexDirection={"row"}
				  alignItems={"center"}
				>
				  <Input
					variant="auth"
					fontSize="sm"
					ms={{ base: "0px", md: "0px" }}
					type="email"
					name="email"
					placeholder={user?.email}
					mb="24px"
					fontWeight="500"
					size="lg"
					bg={bgField}
					disabled={true}
				  />
				</InputGroup>
			  </VStack>
			</Stack>
  
			<Stack direction={{ base: "column", md: "row" }} width={"100%"}>
			  <VStack
				width={{ base: "100%", md: "50%" }}
				alignItems={"flex-start"}
			  >
				<FormLabel
				  display="flex"
				  ms="4px"
				  fontSize="sm"
				  fontWeight="500"
				  color={textColor}
				  name="fullName"
				>
				  Full Name
				</FormLabel>
				<InputGroup
				  display={"flex"}
				  flexDirection={"row"}
				  alignItems={"center"}
				>
				  <Input
					isRequired={true}
					variant="auth"
					fontSize="sm"
					ms={{ base: "0px", md: "0px" }}
					type="name"
					name="fullName"
					mb="24px"
					fontWeight="500"
					size="lg"
					value={formData?.fullName}
					onChange={changeHandler}
				  />
				</InputGroup>
			  </VStack>
  
			  <VStack
				width={{ base: "100%", md: "50%" }}
				alignItems={"flex-start"}
			  >
				<FormLabel
				  display="flex"
				  ms="4px"
				  fontSize="sm"
				  fontWeight="500"
				  color={textColor}
				  name="phoneNumber"
				>
				  Phone No.
				</FormLabel>
				<InputGroup
				  display={"flex"}
				  flexDirection={"row"}
				  alignItems={"center"}
				>
				  <Input
					isRequired={true}
					variant="auth"
					fontSize="sm"
					ms={{ base: "0px", md: "0px" }}
					type="number"
					name="phoneNumber"
					value={formData?.phoneNumber}
					mb="24px"
					fontWeight="500"
					size="lg"
					onChange={changeHandler}
				  />
				</InputGroup>
			  </VStack>
			</Stack>
  
			<Button
			  fontSize="sm"
			  variant="brand"
			  fontWeight="500"
			  w="100%"
			  h="50"
			  mb="24px"
			  onClick={submitHandler}
			  isLoading={loading}
			  loadingText="Updating ..."
			  colorScheme="teal"
			>
			  Save Changes
			</Button>
			{/* Hey */}
		  </FormControl>
		  <Stack></Stack>
		</Stack>
	  </HStack>
	);
  };
  
  export default EditProfile;
  