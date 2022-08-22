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
  useToast,
} from "@chakra-ui/react";

// Custom components
import Banner from "views/admin/addFund/components/Banner";
import TableTopCreators from "views/admin/addFund/components/TableTopCreators";
import HistoryItem from "views/admin/addFund/components/HistoryItem";
import NFT from "components/card/NFT";
import Card from "components/card/Card.js";

// Assets
import { NavLink, useHistory, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { faDollarSign } from "@fortawesome/free-solid-svg-icons";
import { addUserFund } from "actions/user";
import { useEffect } from "react";
import { getAllUserFunds } from "actions/user";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import AddFundTable from "./components/table/AddFundTable";
import { fundTableData } from "../dataTables/variables/columnsData";
import tableDataComplex from "../dataTables/variables/tableDataComplex.json";
import PaginatedItems from "../../../components/pagination/index";
import { successNotification } from "utils/notifications";
import NoTableHistory from "components/card/NoTableHistory";
import CopyToClipboard from "react-copy-to-clipboard";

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
    transactionId: null,
    amount: null,
  });
  console.log("add fund", addFundObj);

  const toast = useToast();
  const changeHandler = (e) => {
    setAddFundObj({ ...addFundObj, [e.target.name]: e.target.value });
  };

  const dispatch = useDispatch();
  const history = useHistory();
  const [copyText, setCopyText] = useState(false);

  const [firstVariation, setFirstVariation] = useState(true);
  const [variationShow, setVariationShow] = useState(false);

  const submitHandler = () => {
    if (addFundObj.amount == null) {
      toast({
        title: "Invalid Amount",
        description: "Please enter amount first",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    } else if (addFundObj.amount != null) {
      setVariationShow(true);
      setFirstVariation(false);
    }
  };
  const [copyIcon, setCopyIcon] = useState(faCopy);
  const [walletaddress, setWalletAddress] = useState(
    "TVw8dWuauoUUzu7PDL7F6Mv1j64SGBJfSn"
  );

  const depositHandler = () => {
    if (addFundObj.transactionId == null) {
      toast({
        title: "Empty transaction field",
        description: "Please enter your Transaction ID",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    } else if (addFundObj.transactionId != null) {
      dispatch(addUserFund(addFundObj, toast));
    }
  };

  const { funds, loading } = useSelector((s) => s.User);
  console.log(
    "🚀 ~ file: index.jsx ~ line 94 ~ getAlluserAddFund ~ funds",
    funds
  );
  const location = useLocation();
  const [limit, pageLimit] = useState(5);

  const addQuery = (key, value) => {
    let pathname = location.pathname;
    let searchParams = new URLSearchParams(location.search);
    searchParams.set(key, value);
    history.push({
      pathname: pathname,
      search: searchParams.toString(),
    });
  };

  const removeQuery = (key) => {
    let pathname = location.pathname;
    let searchParams = new URLSearchParams(location.search);
    searchParams.delete(key);
    history.push({
      pathname: pathname,
      search: searchParams.toString(),
    });
  };

  useEffect(() => {
    dispatch(
      getAllUserFunds(
        location.search ? location.search : `?limit=${limit}&skip=0`
      )
    );
  }, [location.search]);

  const handlePageClick = (offset, pageCount) => {
    addQuery("skip", offset);
  };

  useEffect(() => {
    if (copyIcon == faCheck) {
      setTimeout(() => {
        setCopyIcon(faCopy);
      }, [3000]);
    }
  }, [copyIcon]);

  useEffect(() => {
    setVariationShow(false);
    setFirstVariation(true);
  }, [funds]);

  return (
    <Box pt={{ base: "180px", md: "80px", xl: "80px" }}>
      <VStack width={"100%"} alignItems={"flex-start"} spacing={10}>
        {firstVariation && (
          <Stack
            direction="column"
            w={{ base: "100%", md: "50%" }}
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
          <Stack
            direction={{ base: "column", lg: "row" }}
            width={"100%"}
            spacing={6}
            alignItems={"flex-start"}
          >
            <Stack
              direction="column"
              w={{ base: "100%", lg: "50%" }}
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
                  <VStack
                    width={{ base: "67.5%", md: "75%" }}
                    alignItems={"flex-start"}
                  >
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

                  <VStack
                    width={{ base: "32.5%", md: "25%" }}
                    alignItems={"flex-start"}
                  >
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

                    <CopyToClipboard
                      text={walletaddress}
                      onCopy={() => setCopyText(true)}
                      style={{display: 'flex', flexDirection: 'row', width: '100%', alignItems:'center', background: '#422afb', padding: '12px 0px', borderRadius: '14px'}}
                    >
                      <FontAwesomeIcon
                        size="xl"
                        color={copyIcon == faCheck ? "green" : "#A6B1D2"}
                        onClick={() => {
                          toast({
                            title: "Copied!",
                            description: "Wallet address copied to clipboard.",
                            status: "success",
                            duration: 3000,
                            isClosable: true,
                            position: "top",
                          });
                          setCopyIcon(faCheck);
                        }}
                        icon={copyIcon}
                      />
                    </CopyToClipboard>

                    {/* <Button
                      fontSize="sm"
                      variant="brand"
                      fontWeight="500"
                      w="100%"
                      p={6}
                      onClick={() => {
                        {
                          navigator.clipboard.writeText(walletaddress);
                        }{
                        toast({
                          title: "Copied!",
                          description: "Wallet address copied to clipboard.",
                          status: "success",
                          duration: 3000,
                          isClosable: true,
                          position: "top",
                        });
                      }
                        {
                          setCopyIcon(faCheck);
                        }
                      }}
                    >
                      <FontAwesomeIcon
                        size="lg"
                        color={copyIcon == faCheck ? "#A5DC86" : "#A6B1D2"}
                        // onClick={() => setCopyIcon(faCheck)}
                        icon={copyIcon}
                      />
                    </Button> */}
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
                  isLoading={loading}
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
              w={{ base: "100%", lg: "50%" }}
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
                <OrderedList color={textColor}>
                  <ListItem>Login to your binance account</ListItem>
                  <ListItem>
                    After login click withdraw, set coin, add atleast one
                    address that is given below, in Recipient's Coin Address
                    <UnorderedList py={4} pl={4}>
                      <ListItem>
                        <VStack alignItems={"flex-start"}>
                          <Heading color={textColor} fontSize={"20px"}>
                            USDT WALLET ADDRESS:
                          </Heading>
                          <Text>TVw8dWuauoUUzu7PDL7F6Mv1j64SGBJfSn</Text>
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
                <OrderedList pl={4} color={textColor}>
                  <ListItem>67503401416</ListItem>
                </OrderedList>
              </Stack>
            </Stack>
          </Stack>
        )}

        {funds?.funds?.length > 0 ? (
          <Stack width={"100%"}>
            <AddFundTable
              columnsData={fundTableData}
              tableData={funds.funds}
              addQuery={addQuery}
              removeQuery={removeQuery}
            />
            <PaginatedItems
              itemsPerPage={limit}
              handlePageClickForApi={handlePageClick}
              itemsCount={funds.pagination.total}
            />
          </Stack>
        ) : (
          <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
            <NoTableHistory
              name={"funds history"}
              description={"funds create"}
            />
          </Stack>
        )}
      </VStack>
    </Box>
  );
}
