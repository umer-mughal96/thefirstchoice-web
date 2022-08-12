import React, { useState } from "react";

// Chakra imports
import {
  Box,
  Button,
  Flex,
  Grid,
  Link,
  Text,
  useColorModeValue,
  SimpleGrid,
  Stack,
  VStack,
  FormControl,
  FormLabel,
  Input,
  InputRightElement,
  Icon,
  InputGroup,
  Checkbox,
  Select,
  InputLeftElement,
  HStack,
  OrderedList,
  ListItem,
  UnorderedList,
  Heading,
} from "@chakra-ui/react";

// Custom components
import Banner from "views/admin/addFund/components/Banner";
import TableTopCreators from "views/admin/addFund/components/TableTopCreators";
import HistoryItem from "views/admin/addFund/components/HistoryItem";
import NFT from "components/card/NFT";
import Card from "components/card/Card.js";

// Assets
import Nft1 from "assets/img/nfts/Nft1.png";
import Nft2 from "assets/img/nfts/Nft2.png";
import Nft3 from "assets/img/nfts/Nft3.png";
import Nft4 from "assets/img/nfts/Nft4.png";
import Nft5 from "assets/img/nfts/Nft5.png";
import Nft6 from "assets/img/nfts/Nft6.png";
import Avatar1 from "assets/img/avatars/avatar1.png";
import Avatar2 from "assets/img/avatars/avatar2.png";
import Avatar3 from "assets/img/avatars/avatar3.png";
import Avatar4 from "assets/img/avatars/avatar4.png";
import tableDataTopCreators from "views/admin/addFund/variables/tableDataTopCreators.json";
import { tableColumnsTopCreators } from "views/admin/addFund/variables/tableColumnsTopCreators";
import ColumnsTable from "../dataTables/components/ColumnsTable";
import {
  columnsDataDevelopment,
  columnsDataCheck,
  columnsDataColumns,
  columnsDataComplex,
} from "../dataTables/variables/columnsData";
import tableDataColumns from "../dataTables/variables/tableDataColumns.json";
import { NavLink, useHistory } from "react-router-dom";
import { useDispatch } from "react-redux";
import { faDollarSign } from "@fortawesome/free-solid-svg-icons";
import { addUserFund } from "actions/admin/admin";
import { useEffect } from "react";
import { getAllUserFunds } from "actions/admin/admin";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { SuccessNoty } from "utils/notifications";

export default function AddFund() {
  // // Chakra Color Mode
  // const textColor = useColorModeValue("secondaryGray.900", "white");
  // const textColorBrand = useColorModeValue("brand.500", "white");

  const textColor = useColorModeValue("navy.700", "white");
  const bgColor = useColorModeValue("white", "navy.700");
  const textColorSecondary = "gray.400";
  // const textColorDetails = useColorModeValue("navy.700", "secondaryGray.600");
  const textColorBrand = useColorModeValue("brand.500", "white");
  const brandStars = useColorModeValue("brand.500", "brand.400");

  const [addFundObj, setAddFundObj] = useState({
    transactionId: "",
    amount: "",
  });
  console.log("add fund", addFundObj);

  const changeHandler = (e) => {
    setAddFundObj({ ...addFundObj, [e.target.name]: e.target.value });
  };

  const dispatch = useDispatch();
  const history = useHistory();

  const [firstVariation, setFirstVariation] = useState(true);
  const [variationShow, setVariationShow] = useState(false);

  const submitHandler = () => {
    setVariationShow(true);
    setFirstVariation(false);
  };
  const [copyIcon, setCopyIcon] = useState(faCopy);
  const [walletaddress, setWalletAddress] = useState("09209203910290");

  const depositHandler = () => {
    dispatch(addUserFund(addFundObj));
  };

  useEffect(()=>{
    if(copyIcon == faCheck){
      setTimeout(()=>{
        setCopyIcon(faCopy)
      },[2500])
    }
  },[copyIcon])

  useEffect(() => {
    dispatch(getAllUserFunds());
  }, []);
  return (
    <Box pt={{ base: "180px", md: "80px", xl: "80px" }}>
      <VStack width={"100%"} alignItems={"flex-start"} spacing={10}>
        {firstVariation && (
          <Stack
            direction="column"
            w={{ base: "50%" }}
            background={bgColor}
            borderRadius="20px"
            mx={{ base: "auto", lg: "unset" }}
            p={"20px"}
            alignItems={"flex-start"}
          >
            <Stack>
              <Text
                color={textColor}
                fontSize="22px"
                fontWeight="700"
                lineHeight="100%"
              >
                Add Funds
              </Text>
            </Stack>
            <FormControl flexDirection={"column"} pt={4}>
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                mb="8px"
              >
                Method<Text color={brandStars}>*</Text>
              </FormLabel>

              <Input
                isDisabled
                variant="auth"
                fontSize="sm"
                ms={{ base: "0px", md: "0px" }}
                type="number"
                name="amount"
                placeholder="USDT (TRC20)"
                fontWeight="500"
                size="lg"
              />

              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                mt="16px"
                name="amount"
              >
                Amount<Text color={brandStars}>*</Text>
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <InputLeftElement
                  pointerEvents="none"
                  color="gray.300"
                  fontSize="1.2em"
                  children="$"
                  height="70%"
                />
                <Input
                  isRequired={true}
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="number"
                  name="amount"
                  placeholder="Enter amount"
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  onChange={changeHandler}
                />
              </InputGroup>

              <Button
                fontSize="sm"
                variant="brand"
                fontWeight="500"
                w="100%"
                h="50"
                mb="24px"
                onClick={submitHandler}
              >
                Submit
              </Button>
            </FormControl>
          </Stack>
        )}

        {variationShow && (
          <HStack width={"100%"} spacing={6} alignItems={"flex-start"}>
            <Stack
              direction="column"
              w={{ base: "50%" }}
              background={bgColor}
              borderRadius="20px"
              mx={{ base: "auto", lg: "unset" }}
              p={"20px"}
              alignItems={"flex-start"}
            >
              <Stack>
                <Text
                  color={textColor}
                  fontSize="22px"
                  fontWeight="700"
                  lineHeight="100%"
                >
                  Add Funds
                </Text>
              </Stack>
              <FormControl flexDirection={"column"} pt={4}>
                <HStack width={"100%"} alignItems={"flex-start"}>
                  <VStack width={"75%"} alignItems={"flex-start"}>
                    <FormLabel
                      display="flex"
                      ms="4px"
                      fontSize="sm"
                      fontWeight="500"
                      color={textColor}
                      mt="16px"
                      name="amount"
                    >
                      USDT (TRC 20) WALLET ADDRESS
                      <Text color={brandStars}>*</Text>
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
                        type="number"
                        name="walletaddress"
                        placeholder={walletaddress}
                        mb="24px"
                        fontWeight="500"
                        size="lg"
                      />
                    </InputGroup>
                  </VStack>

                  <VStack width={"25%"} alignItems={"flex-start"}>
                    <FormLabel
                      display="flex"
                      ms="4px"
                      fontSize="sm"
                      fontWeight="500"
                      color={textColor}
                      mt="16px"
                      name="amount"
                    >
                      Copy Address<Text color={brandStars}>*</Text>
                    </FormLabel>
                    <Button
                      fontSize="sm"
                      variant="brand"
                      fontWeight="500"
                      w="100%"
                      p={6}
                      onClick={() => {{navigator.clipboard.writeText(walletaddress)}; {setCopyIcon(faCheck)}; {SuccessNoty('Copied to Clipboard')}}}
                    >
                      <FontAwesomeIcon
                        size="lg"
                        color={copyIcon == faCheck ? "#A5DC86" : "#A6B1D2"}
                        // onClick={() => setCopyIcon(faCheck)}
                        icon={copyIcon}
                      />
                    </Button>
                  </VStack>
                </HStack>

                <FormLabel
                  display="flex"
                  ms="4px"
                  fontSize="sm"
                  fontWeight="500"
                  color={textColor}
                  mt="16px"
                  name="amount"
                >
                  Transaction ID<Text color={brandStars}>*</Text>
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
                    name="transactionId"
                    placeholder="eg:67503401416"
                    mb="24px"
                    fontWeight="500"
                    size="lg"
                    onChange={changeHandler}
                  />
                </InputGroup>

                <Button
                  fontSize="sm"
                  variant="brand"
                  fontWeight="500"
                  w="100%"
                  h="50"
                  mb="24px"
                  onClick={depositHandler}
                >
                  Deposit
                </Button>
              </FormControl>
            </Stack>

            <Stack
              direction="column"
              w={{ base: "50%" }}
              background={bgColor}
              borderRadius="20px"
              mx={{ base: "auto", lg: "unset" }}
              p={"20px"}
              alignItems={"flex-start"}
              pb={4}
            >
              <Stack>
                <Text
                  color={textColor}
                  fontSize="22px"
                  fontWeight="700"
                  lineHeight="100%"
                >
                  How to add Funds?
                </Text>
              </Stack>

              <Stack>
                <OrderedList color={"#A0AEC0"}>
                  <ListItem>Login to your binance account</ListItem>
                  <ListItem>
                    After login click withdraw, set coin, add atleast one
                    address that is given below, in Recipient's Coin Address
                    <UnorderedList py={4} pl={4}>
                      <ListItem>
                        <VStack alignItems={"flex-start"}>
                          <Heading color={"white"} fontSize={"20px"}>
                            USDT WALLET ADDRESS:
                          </Heading>
                          <Text>TEtzirXFHgSPmgjWBupMi5wbaETexsHkFR</Text>
                        </VStack>
                      </ListItem>
                    </UnorderedList>
                  </ListItem>
                  <ListItem>
                    Please ensure that the deposit and withdrawal are on the
                    same network, otherwise the withdrawal will fail.
                  </ListItem>
                  <ListItem>Add amount</ListItem>
                  <ListItem>
                    And then submit after submit you shall get an transaction id
                    put that id in below then click deposit
                  </ListItem>
                </OrderedList>

                <Heading
                  bgColor={"navy.800"}
                  p={2}
                  width={"max-content"}
                  fontSize={"1.5rem"}
                  color={"white"}
                >
                  Valid Formats of Transaction Ids
                </Heading>
                <OrderedList pl={4} color={"#A0AEC0"}>
                  <ListItem>67503401416</ListItem>
                </OrderedList>
              </Stack>
            </Stack>
          </HStack>
        )}

        <Stack width={"100%"}>
          <ColumnsTable
            columnsData={columnsDataColumns}
            tableData={tableDataColumns}
          />
        </Stack>
      </VStack>

      {/* Main Fields */}
      {/* <Grid
        mb='20px'
        gridTemplateColumns={{ xl: "repeat(3, 1fr)", "2xl": "1fr 0.46fr" }}
        gap={{ base: "20px", xl: "20px" }}
        display={{ base: "block", xl: "grid" }}> */}
      {/* <Flex
          flexDirection='column'
          gridArea={{ xl: "1 / 1 / 2 / 3", "2xl": "1 / 1 / 2 / 2" }}>
          <Banner />
          <Flex direction='column'>
            <Flex
              mt='45px'
              mb='20px'
              justifyContent='space-between'
              direction={{ base: "column", md: "row" }}
              align={{ base: "start", md: "center" }}>
              <Text color={textColor} fontSize='2xl' ms='24px' fontWeight='700'>
                Trending NFTs
              </Text>
              <Flex
                align='center'
                me='20px'
                ms={{ base: "24px", md: "0px" }}
                mt={{ base: "20px", md: "0px" }}>
                <Link
                  color={textColorBrand}
                  fontWeight='500'
                  me={{ base: "34px", md: "44px" }}
                  to='#art'>
                  Art
                </Link>
                <Link
                  color={textColorBrand}
                  fontWeight='500'
                  me={{ base: "34px", md: "44px" }}
                  to='#music'>
                  Music
                </Link>
                <Link
                  color={textColorBrand}
                  fontWeight='500'
                  me={{ base: "34px", md: "44px" }}
                  to='#collectibles'>
                  Collectibles
                </Link>
                <Link color={textColorBrand} fontWeight='500' to='#sports'>
                  Sports
                </Link>
              </Flex>
            </Flex>
            <SimpleGrid columns={{ base: 1, md: 3 }} gap='20px'>
              <NFT
                name='Abstract Colors'
                author='By Esthera Jackson'
                bidders={[
                  Avatar1,
                  Avatar2,
                  Avatar3,
                  Avatar4,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                ]}
                image={Nft1}
                currentbid='0.91 ETH'
                download='#'
              />
              <NFT
                name='ETH AI Brain'
                author='By Nick Wilson'
                bidders={[
                  Avatar1,
                  Avatar2,
                  Avatar3,
                  Avatar4,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                ]}
                image={Nft2}
                currentbid='0.91 ETH'
                download='#'
              />
              <NFT
                name='Mesh Gradients '
                author='By Will Smith'
                bidders={[
                  Avatar1,
                  Avatar2,
                  Avatar3,
                  Avatar4,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                ]}
                image={Nft3}
                currentbid='0.91 ETH'
                download='#'
              />
            </SimpleGrid>
            <Text
              mt='45px'
              mb='36px'
              color={textColor}
              fontSize='2xl'
              ms='24px'
              fontWeight='700'>
              Recently Added
            </Text>
            <SimpleGrid
              columns={{ base: 1, md: 3 }}
              gap='20px'
              mb={{ base: "20px", xl: "0px" }}>
              <NFT
                name='Swipe Circles'
                author='By Peter Will'
                bidders={[
                  Avatar1,
                  Avatar2,
                  Avatar3,
                  Avatar4,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                ]}
                image={Nft4}
                currentbid='0.91 ETH'
                download='#'
              />
              <NFT
                name='Colorful Heaven'
                author='By Mark Benjamin'
                bidders={[
                  Avatar1,
                  Avatar2,
                  Avatar3,
                  Avatar4,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                ]}
                image={Nft5}
                currentbid='0.91 ETH'
                download='#'
              />
              <NFT
                name='3D Cubes Art'
                author='By Manny Gates'
                bidders={[
                  Avatar1,
                  Avatar2,
                  Avatar3,
                  Avatar4,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                  Avatar1,
                ]}
                image={Nft6}
                currentbid='0.91 ETH'
                download='#'
              />
            </SimpleGrid>
          </Flex>
        </Flex>
        <Flex
          flexDirection='column'
          gridArea={{ xl: "1 / 3 / 2 / 4", "2xl": "1 / 2 / 2 / 3" }}>
          <Card px='0px' mb='20px'>
            <TableTopCreators
              tableData={tableDataTopCreators}
              columnsData={tableColumnsTopCreators}
            />
          </Card>
          <Card p='0px'>
            <Flex
              align={{ sm: "flex-start", lg: "center" }}
              justify='space-between'
              w='100%'
              px='22px'
              py='18px'>
              <Text color={textColor} fontSize='xl' fontWeight='600'>
                History
              </Text>
              <Button variant='action'>See all</Button>
            </Flex>

            <HistoryItem
              name='Colorful Heaven'
              author='By Mark Benjamin'
              date='30s ago'
              image={Nft5}
              price='0.91 ETH'
            />
            <HistoryItem
              name='Abstract Colors'
              author='By Esthera Jackson'
              date='58s ago'
              image={Nft1}
              price='0.91 ETH'
            />
            <HistoryItem
              name='ETH AI Brain'
              author='By Nick Wilson'
              date='1m ago'
              image={Nft2}
              price='0.91 ETH'
            />
            <HistoryItem
              name='Swipe Circles'
              author='By Peter Will'
              date='1m ago'
              image={Nft4}
              price='0.91 ETH'
            />
            <HistoryItem
              name='Mesh Gradients '
              author='By Will Smith'
              date='2m ago'
              image={Nft3}
              price='0.91 ETH'
            />
            <HistoryItem
              name='3D Cubes Art'
              author='By Manny Gates'
              date='3m ago'
              image={Nft6}
              price='0.91 ETH'
            />
          </Card>
        </Flex> */}
      {/* </Grid> */}
      {/* Delete Product */}
    </Box>
  );
}
