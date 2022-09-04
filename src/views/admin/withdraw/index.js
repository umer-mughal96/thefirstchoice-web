import {
  Heading,
  HStack,
  Stack,
  Text,
  useColorModeValue,
  VStack,
  FormControl,
  FormLabel,
  InputLeftElement,
  Input,
  InputGroup,
  Button,
  useToast,
  CircularProgress,
} from "@chakra-ui/react";
import { getAllWithdraws } from "actions/user";
import { createWithdraw } from "actions/user";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";

import { withdrawTableData } from "../dataTables/variables/columnsData";
import tableDataComplex from "../dataTables/variables/tableDataComplex.json";
import WithdrawTable from "./components/table/WithdrawTable";
import PaginatedItems from "../../../components/pagination/index";
import { memberships } from "constants/membership";
import NoTableHistory from "components/card/NoTableHistory";

const Withdraw = () => {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const bgSecondary = useColorModeValue("#FCEAEA", "navy.700");
  const textColor = useColorModeValue("navy.700", "white");
  const bgColor = useColorModeValue("white", "navy.700");
  const brandStars = useColorModeValue("brand.500", "brand.400");
  const textColorSecondary = "gray.400";
  const bg = useColorModeValue("white", "navy.800");
  const [openWithdraw, setOpenWithdraw] = useState();
  console.log("🚀 ~ file: index.js ~ line 39 ~ Withdraw ~ openWithdraw", openWithdraw)

  const [isLoading, setIsLoading] = useState(false)
  const { loading, withdrawls, userAccount } = useSelector(
    (state) => state.User
  );
  const location = useLocation();

  const [withdrawObj, setWithdrawObj] = useState({
    amount: null,
  });

  const defaultWithdrawlFee = 2;

  const changeHandler = (e) => {
    console.log(
      "🚀 ~ file: index.js ~ line 46 ~ Withdraw ~ withdrawObj",
      e.target.value
    );

    if (userAccount?.account?.totalBalance < e.target.value) {
      toast({
        title: "Amount Exceed",
        description: "You dont have enough balance!",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    }
    if (
      +e.target.value <= userAccount?.account?.totalBalance &&
      +e.target.value !== 0
    ) {
      setWithdrawObj({ ...withdrawObj, [e.target.name]: +e.target.value });
    }
    if (+e.target.value == 0) {
      setWithdrawObj({ ...withdrawObj, amount: null });
    }
    // setTotalBalance(+totalBalance - +e.target.value)
  };

  const dispatch = useDispatch();
  const history = useHistory();
  const toast = useToast();

  const [firstVariation, setFirstVariation] = useState(true);
  const [variationShow, setVariationShow] = useState(false);

  const submitHandler = () => {
    if (!withdrawObj.amount) {
      toast({
        title: "Amount Required",
        description: "Please enter amount for withdraw!",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      });
    } else {
      dispatch(createWithdraw(withdrawObj, toast));
      setWithdrawObj({
        ...withdrawObj, amount: null
      })
    }
  };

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
    setIsLoading(true)
    dispatch(
      getAllWithdraws(
        location.search ? location.search : `?&skip=0`
      )
    );
    setIsLoading(false)

  }, [location.search]);

  const handlePageClick = (offset, pageCount) => {
    addQuery("skip", offset);
  };
  const [totalBalance, setTotalBalance] = useState(0);
  useEffect(() => {
    if (userAccount?.account) {
      setTotalBalance(
        +userAccount?.account?.referralEarning +
          +userAccount?.account?.myEarning
      );
    }
  }, [userAccount?.account]);


// Get the start day of month 
const currentDate = new Date(); 
useEffect(()=>{
  setOpenWithdraw(currentDate.getDate())
},[currentDate.getDate()])

// function startOfMonth(date)
//   { 
//    return new Date(date.getFullYear(), date.getMonth(), 1);
//   }

//   function sixteenOfMonth(date)
//   { 
//    return new Date(date.getFullYear(), date.getMonth(), 16);
//   }

 const firstDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 4)
 const sixteenthDay = new Date(currentDate.getFullYear(), currentDate.getMonth(), 16);

 console.log('currentdate',currentDate);
console.log('aaaaaa', firstDay);
console.log('aaaaaa',sixteenthDay);


  return (
    <Stack
      width={"100%"}
      direction={"column"}
      alignItems={"center"}
      spacing={10}
      pt={{ base: "180px", md: "80px", xl: "80px" }}
    >
      {openWithdraw == 1 || openWithdraw == 16 ?
            (<Stack
              direction="column"
              w={{ base: "100%", md: "60%", lg: "50%" }}
              background={bgColor}
              borderRadius="20px"
              mx={{ base: "auto", lg: "unset" }}
              p={"20px"}
              alignItems={"flex-start"}
            >
              <HStack width={"100%"} justifyContent={"space-between"}>
                <Heading
                  fontSize={"1.5rem"}
                  fontWeight={"500"}
                  color={textColorPrimary}
                >
                  Withdraw Funds
                </Heading>
                <Text
                  fontSize={"0.875rem"}
                  fontWeight={"600"}
                  color={textColorPrimary}
                >
                  My Balance: ${userAccount?.account?.totalBalance}
                </Text>
              </HStack>
              <FormControl flexDirection={"column"} pt={4}>
                <FormLabel
                  display="flex"
                  ms="4px"
                  fontSize="sm"
                  fontWeight="500"
                  color={textColor}
                  mb="8px"
                >
                  Withdrawl Amount<Text color={brandStars}>*</Text>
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
                    height={"100%"}
                  />
                  <Input
                    variant="auth"
                    fontSize="sm"
                    ms={{ base: "0px", md: "0px" }}
                    type="number"
                    name="amount"
                    placeholder="Enter Amount..."
                    fontWeight="500"
                    size="lg"
                    value={withdrawObj.amount}
                    onChange={changeHandler}
                  />
                </InputGroup>
      
                <FormLabel
                  display="flex"
                  ms="4px"
                  fontSize="sm"
                  fontWeight="500"
                  color={textColor}
                  mt="16px"
                  name="withdrawlFee"
                >
                  Withdrawl Fee<Text color={brandStars}>*</Text>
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
                    isDisabled
                    variant="auth"
                    fontSize="sm"
                    ms={{ base: "0px", md: "0px" }}
                    type="number"
                    name="amount"
                    mb="24px"
                    fontWeight="500"
                    size="lg"
                    value={defaultWithdrawlFee}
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
                  onClick={submitHandler}
                >
                  Withdraw
                </Button>
              </FormControl>
            </Stack>)
        :
      (
        <VStack width={"100%"} alignItems={"center"} spacing={10}>
          <VStack
            width={"70%"}
            py={"24px"}
            px={"26px"}
            background={bg}
            borderRadius={"20px"}
            spacing={4}
          >
            <HStack width={"100%"} justifyContent={"space-between"}>
              <Heading
                fontSize={"1.5rem"}
                fontWeight={"500"}
                color={textColorPrimary}
              >
                Withdraw Funds
              </Heading>
              <Text
                fontSize={"0.875rem"}
                fontWeight={"600"}
                color={textColorPrimary}
              >
                My Balance: ${userAccount?.account?.totalBalance}
              </Text>
            </HStack>

            <HStack
              width={"100%"}
              background={bgSecondary}
              color={"#EB5F60"}
              p={"10px"}
              borderRadius={"0.358rem"}
              mb={"16px !important"}
            >
              <Text>
                Withdrawls will only be available twice in a month.
              </Text>
            </HStack>
          </VStack>

          <Text color={"#EB5F60"}>
            <b>Note:</b> Withdrawl Requests will be held on first (1) and sixteenth (16) of month.
          </Text>
        </VStack>
      )}



      {isLoading ?
        <CircularProgress isIndeterminate={true}/>
        :
      withdrawls?.withdraws?.length > 0 ? (
        <VStack width={"100%"}>
          <WithdrawTable
            columnsData={withdrawTableData}
            tableData={withdrawls?.withdraws}
            addQuery={addQuery}
            removeQuery={removeQuery}
          />
          <PaginatedItems
            itemsPerPage={limit}
            handlePageClickForApi={handlePageClick}
            itemsCount={withdrawls?.pagination?.total}
          />
        </VStack>
      ) : (
        <Stack width={"100%"} pt={{ base: "180px", md: "60px", xl: "60px" }}>
          <NoTableHistory name={"withdrawl history"} description={'withdrawls created'} />
        </Stack>
      )}
    </Stack>
  );
};

export default Withdraw;
