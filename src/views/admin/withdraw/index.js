import {
  Heading,
  HStack,
  Stack,
  Text,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import React from "react";

import { columnsDataComplex, withdrawTableData } from '../dataTables/variables/columnsData'
import tableDataComplex from '../dataTables/variables/tableDataComplex.json'
import WithdrawTable from "./components/table/WithdrawTable";

const Withdraw = () => {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = "gray.400";
  const bg = useColorModeValue("white", "navy.800");
  const bgSecondary = useColorModeValue("#FCEAEA", "navy.700");
  return (
    <Stack
      width={"100%"}
      direction={"column"}
      alignItems={"center"}
      spacing={10}
      pt={{ base: "180px", md: "80px", xl: "80px" }}
    >
      <VStack
        width={"70%"}
        py={"24px"}
        px={'26px'}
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
            My Balance: $0.00
          </Text>
        </HStack>

        <HStack
          width={"100%"}
          background={bgSecondary}
          color={'#EB5F60'}
          p={"10px"}
          borderRadius={"0.358rem"}
          mb={'16px !important'}
        >
          <Text>
            You do not have enough funds in your account to complete this
            operation.
          </Text>
        </HStack>
      </VStack>

      <Text color={'#EB5F60'}>
        <b>Note:</b> 
        {" "}
        Payouts Requested on Wednesday will be paid on Sunday and withdraw requested on Sunday will be paid on Wednesday.
      </Text>

      <WithdrawTable columnsData={withdrawTableData}
            tableData={tableDataComplex.withdrawlList}/>
    </Stack>
  );
};

export default Withdraw;
