import {
	Button,
	Heading,
	HStack,
	ListItem,
	Stack,
	Text,
	UnorderedList,
	useColorModeValue,
	VStack,
	useToast,
} from "@chakra-ui/react";
import Card from "components/card/Card";
import React, {useEffect} from "react";
import ReferalsTable from "./components/table/ReferalsTable";
import {
	columnsDataComplex,
	referalTableData,
} from "../dataTables/variables/columnsData";
import tableDataComplex from "../dataTables/variables/tableDataComplex.json";
import {useDispatch, useSelector} from "react-redux";
import {useLocation} from "react-router-dom";
import {getAllReferals} from "actions/user";

const Referals = () => {
	const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
	const textColorSecondary = "gray.400";
	const bg = useColorModeValue("#F4F7FE", "navy.700");
	const {referals} = useSelector(s => s.User);
	return (
		<Stack pt={{base: "180px", md: "80px", xl: "80px"}} spacing={10}>
			<Card
				direction="column"
				w="100%"
				p="20px"
				overflowX={{sm: "scroll", lg: "hidden"}}
			>
				<VStack width={"100%"} spacing={4} alignItems={"flex-start"}>
					<HStack>
						<Heading fontSize={"1.5rem"} fontWeight={"600"}>
							Multilevel referals view{" "}
							<span
								style={{
									fontWeight: "500",
									fontSize: "0.875rem",
									color: "#A4ADC7",
								}}
							>
								until 10th level
							</span>
						</Heading>
					</HStack>
					<HStack
						width={"100%"}
						background={bg}
						color={textColorPrimary}
						p={"10px"}
						borderRadius={"0.358rem"}
					>
						<Text>
							You have 1 direct referral(s) and 0 total referral(s) until 9th
							level.
						</Text>
					</HStack>
					{/* <HStack width={'100%'} justifyContent={'flex-end'}>
          <Button
              fontSize='sm'
              variant='brand'
              fontWeight='500'
              h='8'
              >
              View Sale
            </Button>
            <Button
              fontSize='sm'
              variant='brand'
              fontWeight='500'
              h='8'
              >
              Close all
            </Button>
            <Button
              fontSize='sm'
              variant='brand'
              fontWeight='500'
              h='8'
              >
              Expand all
            </Button>
          </HStack>
          <HStack width={'100$'} justifyContent={'flex-start'}>
            <UnorderedList width={'100%'} spacing={2}>
             <ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
              Ali12345
             </ListItem>
            </UnorderedList>
          </HStack> */}
				</VStack>
			</Card>
			<VStack width="100%" alignItems={'flex-start'} spacing={1}>
				<Heading fontSize={"1.3rem"} fontWeight={"600"}>
					Direct
				</Heading>
				<Text fontSize={"0.875rem"} fontWeight={"500"} color={'#A4ADC7'}>
					Total: {referals?.referrals?.direct.length} affiliates
				</Text>
				<HStack width={"100%"}>
					<ReferalsTable
						columnsData={referalTableData}
						tableData={referals?.referrals?.direct}
					/>
				</HStack>
			</VStack>

			<VStack width="100%" alignItems={'flex-start'} spacing={1}>
				<Heading fontSize={"1.3rem"} fontWeight={"600"}>
					Level 1
				</Heading>
				<Text fontSize={"0.875rem"} fontWeight={"500"} color={'#A4ADC7'}>
					Total: {referals?.referrals?.lv1.length} affiliates
				</Text>
				<HStack width={"100%"}>
					<ReferalsTable
						columnsData={referalTableData}
						tableData={referals?.referrals?.lv1}
					/>
				</HStack>
			</VStack>
		</Stack>
	);
};

export default Referals;
