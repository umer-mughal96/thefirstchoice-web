// Chakra imports
import {Box, Button, Heading, HStack, ListItem, Stack, Text, UnorderedList, useColorModeValue, useToast} from "@chakra-ui/react";
import {faCheck} from "@fortawesome/free-solid-svg-icons";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {buyUserMembership} from "actions/user";
// Custom components
import Card from "components/card/Card.js";
import {memberships} from "constants/membership";
import React from "react";
import {useState} from "react";
import {useDispatch, useSelector} from "react-redux";

export default function Information(props) {
	const {packages, title, value, ...rest} = props;
	// Chakra Color Mode
	const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
	const textColorSecondary = "gray.400";
	const bg = useColorModeValue("white", "navy.700");
	const {user} = useSelector(s => s.Auth);
	const {isPackagePurchased, loading} = useSelector(s => s.User);
	const toast = useToast();
	const [selectedPackage , setSelectedPackage] = useState(0)
	const dispatch = useDispatch()
	const packageHandler = (obj) => {
		const buyPackage = {
			membershipId: obj.membershipId,
			packageAmount: obj.packageAmount,
			unlockLevels: obj.unlockLevels
		}
		dispatch(buyUserMembership(buyPackage,toast))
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
				{user.membershipId == packages.membershipId ? <><FontAwesomeIcon
					size="xl"
					color={"#4BB543"}
					// onClick={() => setCopyIcon(faCheck)}
					icon={faCheck}
				/>
					<Text>
						Current Package
					</Text>
				</> : <Button
					fontSize="sm"
					variant="brand"
					fontWeight="500"
					w="100%"
					h="50"
					onClick={() => {
						if (user?.membershipId > 0 && user?.membershipId < 10 || isPackagePurchased) {
							toast({
								title: 'Membership',
								description: 'You have already one membership!',
								status: 'error',
								duration: 6000,
								isClosable: true,
								position: 'top'
							})
						} else {
							setSelectedPackage(packages.membershipId)
							packageHandler(packages)

						}
					}}
					isLoading={selectedPackage== packages.membershipId ? loading : false}
					loadingText="Purchasing ..."
					colorScheme="teal"
				>
					Upgrade
				</Button>
				}

			</Stack>
		</Card>
	);
}
