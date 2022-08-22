import React, {useState} from "react";
import {
	Button,
	FormControl,
	FormLabel,
	HStack,
	Icon,
	Input,
	InputGroup,
	InputRightElement,
	Stack,
	useColorModeValue,
	VStack,
	useToast
} from "@chakra-ui/react";
import {RiEyeCloseLine} from "react-icons/ri";
import {MdOutlineRemoveRedEye} from "react-icons/md";
import {useDispatch, useSelector} from "react-redux";
import {updateAccountDetails} from "actions/user";

const ChangePassword = () => {
	const textColor = useColorModeValue("navy.700", "white");
	const textColorSecondary = "gray.400";
	const bgColor = useColorModeValue("white", "navy.800");
	const toast = useToast();

	const [show, setShow] = useState(false);
	const handleClick = () => setShow(!show);

	const {loading, user} = useSelector(state => state.Auth)
	const [formData, setFormData] = useState({
		oldPassword: '',
		newPassword: '',
		reNewPassword : ''
	})
    console.log("🚀 ~ file: ChangePassword.js ~ line 38 ~ ChangePassword ~ formData", formData)


	const dispatch = useDispatch();
	const changeHandler = (e) => {
		setFormData({...formData, [e.target.name]: e.target.value})
	}

	const submitHandler = () => {
		if(!formData.oldPassword || !formData.newPassword || !formData.reNewPassword){
			return toast({
				title: 'Empty Fields',
				description: 'Fields are Required!',
				status: 'error',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
		}
		if(formData.oldPassword.length < 6){
			return toast({
				title: 'Password',
				description: 'Paswword length must be greater than 6!',
				status: 'error',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
		}
		if(formData.newPassword != formData.reNewPassword){
			return toast({
				title: 'Password Required',
				description: 'Paswword does not match!',
				status: 'error',
				duration: 3000,
				isClosable: true,
				position: 'top'
			})
		}
		
		console.log("🚀 ~ file: ChangePassword.js ~ line 51 ~ submitHandler ~ formData.oldPassword.length", formData.oldPassword.length)
		
		dispatch(updateAccountDetails(formData, toast));
	}
	return (
		<HStack width={"100%"} spacing={6} alignItems={"flex-start"}>
			<Stack
				direction="column"
				w={{base: "100%"}}
				background={bgColor}
				borderRadius="20px"
				p={"10px"}
				alignItems={"flex-start"}
				spacing={4}
			>
				<FormControl flexDirection={"column"} pt={2}>
					<HStack width={"100%"}>
						<VStack width={{base: '100%' ,md:"50%"}} alignItems={"flex-start"}>
							<FormLabel
								ms="4px"
								fontSize="sm"
								fontWeight="500"
								color={textColor}
								display="flex"
							>
								Old Password
							</FormLabel>
							<InputGroup size="md">
								<Input
									isRequired={true}
									fontSize="sm"
									placeholder="Old Password"
									name="oldPassword"
									mb="24px"
									size="lg"
									type={show ? "text" : "password"}
									variant="auth"
									onChange={changeHandler}
								/>
								<InputRightElement display="flex" alignItems="center" mt="4px">
									<Icon
										color={textColorSecondary}
										_hover={{cursor: "pointer"}}
										as={show ? RiEyeCloseLine : MdOutlineRemoveRedEye}
										onClick={handleClick}
									/>
								</InputRightElement>
							</InputGroup>
						</VStack>
					</HStack>

					<Stack direction={{base: 'column', md: 'row'}} width={"100%"}>
						<VStack width={{base: '100%' ,md:"50%"}} alignItems={"flex-start"}>
							<FormLabel
								ms="4px"
								fontSize="sm"
								fontWeight="500"
								color={textColor}
								display="flex"
								
							>
								New Password
							</FormLabel>
							<InputGroup size="md">
								<Input
									isRequired={true}
									fontSize="sm"
									placeholder="New Password"
									name="newPassword"
									mb="24px"
									size="lg"
									type={show ? "text" : "password"}
									variant="auth"
									onChange={changeHandler}
								/>
								<InputRightElement display="flex" alignItems="center" mt="4px">
									<Icon
										color={textColorSecondary}
										_hover={{cursor: "pointer"}}
										as={show ? RiEyeCloseLine : MdOutlineRemoveRedEye}
										onClick={handleClick}
									/>
								</InputRightElement>
							</InputGroup>
						</VStack>

						<VStack width={{base: '100%' ,md:"50%"}} alignItems={"flex-start"}>
							<FormLabel
								ms="4px"
								fontSize="sm"
								fontWeight="500"
								color={textColor}
								display="flex"
								
							>
								Retype New Password
							</FormLabel>
							<InputGroup size="md">
								<Input
									isRequired={true}
									fontSize="sm"
									placeholder="Retype New Password"
									name="reNewPassword"
									mb="24px"
									size="lg"
									type={show ? "text" : "password"}
									variant="auth"
								onChange={changeHandler}
								/>
								<InputRightElement display="flex" alignItems="center" mt="4px">
									<Icon
										color={textColorSecondary}
										_hover={{cursor: "pointer"}}
										as={show ? RiEyeCloseLine : MdOutlineRemoveRedEye}
										onClick={handleClick}
									/>
								</InputRightElement>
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
				</FormControl>
				<Stack></Stack>
			</Stack>
		</HStack>
	);
};

export default ChangePassword;
