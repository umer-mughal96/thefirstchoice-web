import {
	Button,
	FormControl,
	FormLabel,
	HStack,
	Input,
	Stack,
	useColorModeValue,
	VStack,
	useToast
} from "@chakra-ui/react";
import {updateAccountDetails} from "actions/user";
import React from "react";
import {useEffect} from "react";
import {useState} from "react";
import {useDispatch, useSelector} from "react-redux";

const PaymentAccounts = () => {
	const textColor = useColorModeValue("navy.700", "white");
	const bgColor = useColorModeValue("white", "navy.800");
	const [walletAddress, setWalletAddress] = useState(null)
	const dispatch = useDispatch();
	const {loading, user} = useSelector(state => state.Auth)
	const toast = useToast()

	const changeHandler = (e) => {
		setWalletAddress(e.target.value);
	}

	const submitHandler = () => {
		if(walletAddress != null){
		dispatch(updateAccountDetails({wallet: walletAddress}, toast))
	}else{
		return toast({
			title: 'Empty Field',
			description: 'Field is Required!',
			status: 'error',
			duration: 3000,
			isClosable: true,
			position: 'top'
		})
	}
}

	useEffect(() => {
		if (user) {
			setWalletAddress(user.wallet)
		}
	}, [user])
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
					<VStack alignItems={"flex-start"} mb={'24px'}>
						<FormLabel
							ms="4px"
							fontSize="sm"
							fontWeight="500"
							color={textColor}
							display="flex"
						>
							USDT (TRC20) (Deposit Wallet Address: TRC20)
						</FormLabel>

						<Input
							isRequired={true}
							fontSize="sm"
							placeholder="USDT (TRC20)"
							name="text"
							mb="24px"
							size="lg"
							variant="auth"
							onChange={changeHandler}
							value={walletAddress}
						/>
					</VStack>

					<Button
						fontSize="sm"
						variant="brand"
						fontWeight="500"
						w="100%"
						h="50"
						onClick={submitHandler}
						isLoading={loading}
						loadingText="Updating ..."
						colorScheme="teal"
					>
						Save Changes
					</Button>
				</FormControl>
			</Stack>
		</HStack>
	);
};

export default PaymentAccounts;
