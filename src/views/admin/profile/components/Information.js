// Chakra imports
import {Box, Button, Heading, HStack, ListItem, Stack, Text, UnorderedList, useColorModeValue} from "@chakra-ui/react";
import {buyUserMembership} from "actions/user";
// Custom components
import Card from "components/card/Card.js";
import {memberships} from "constants/membership";
import React from "react";
import {useDispatch, useSelector} from "react-redux";

export default function Information(props) {
	const {packages, title, value, ...rest} = props;
	console.log("🚀 ~ file: Information.js ~ line 9 ~ Information ~ packages", packages)
	// Chakra Color Mode
	const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
	const textColorSecondary = "gray.400";
	const bg = useColorModeValue("white", "navy.700");
	const {user} = useSelector(s => s.Auth);

	const dispatch = useDispatch()
	const packageHandler = (obj) => {
		const buyPackage = {
			membershipId: obj.membershipId,
			packageAmount: obj.packageAmount,
			unlockLevels: obj.unlockLevels
		}
		dispatch(buyUserMembership(buyPackage))
	}
	return (
		<Card bg={bg} {...rest}>
			<Stack display={'flex'} flexDirection={'column'} alignItems={'center'} spacing={4}>
				<Heading color={textColorPrimary} fontWeight={'500'} fontSize={'1.5rem'}>{packages.title}</Heading>

				<HStack height={'30px'} alignItems={'flex-end'} spacing={1}>

					<Text fontWeight='500' color={textColorSecondary} fontSize='md' pb={'4px'}>
						$
					</Text>
					<Text fontWeight='600' color={textColorSecondary} fontSize='md'>
						{packages.packageAmount}
					</Text>

				</HStack>
				<Stack width={'100%'}>
					<UnorderedList width={'100%'} flexDirection={'column'} spacing={2}>
						<ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
							Daily Income : ${packages.dailyIncome}
						</ListItem>
						<ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
							Validity : 365 Days
						</ListItem>
						<ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
							Unlock Level : Level {packages.unlockLevels}
						</ListItem>
					</UnorderedList>
				</Stack>
				{/* <Text color={textColorPrimary} fontWeight='500' fontSize='md'>
=======
  const dispatch = useDispatch()
  const packageHandler = (obj) =>{
    const buyPackage = {
      membershipId: obj?.membershipId,
      packageAmount: obj?.packageAmount,
      unlockLevels: obj?.unlockLevels
    }

    dispatch(buyUserMembership(buyPackage))
  }
  return (
    <Card bg={bg} {...rest}>
      <Stack display={'flex'} flexDirection={'column'} alignItems={'center'} spacing={4}>
      <Heading color={textColorPrimary} fontWeight={'500'} fontSize={'1.5rem'}>{packages?.title}</Heading>
        
        <HStack height={'30px'} alignItems={'flex-end'} spacing={1}>
        
        <Text fontWeight='500' color={textColorSecondary} fontSize='md' pb={'4px'}>
          $
        </Text>
        <Text fontWeight='600' color={textColorSecondary} fontSize='md'>
          {packages?.packageAmount} 
        </Text>

        </HStack>
        <Stack width={'100%'}>
        <UnorderedList width={'100%'} flexDirection={'column'} spacing={2}>
          <ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
          Daily Income : ${packages?.dailyIncome}
          </ListItem>
          <ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
          Validity : 365 Days
          </ListItem>
          <ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
          Unlock Level : Level {packages?.unlockLevels}
          </ListItem>
        </UnorderedList>
        </Stack>
        {/* <Text color={textColorPrimary} fontWeight='500' fontSize='md'>
>>>>>>> f2994b58e94585211e65682b2b5ca87c40dff08e
          {value}
        </Text> */}
				{user.membershipId == packages.membershipId ? <Button
					fontSize="sm"
					variant="brand"
					fontWeight="500"
					w="100%"
					h="50"
				//   onClick={() =>packageHandler(packages)}
				>
					Purchased
				</Button> : <Button
					fontSize="sm"
					variant="brand"
					fontWeight="500"
					w="100%"
					h="50"
					onClick={() => packageHandler(packages)}
				>
					Upgrade
				</Button>
				}

			</Stack>
		</Card>
	);
}
