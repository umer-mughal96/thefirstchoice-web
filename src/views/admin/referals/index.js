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
import React, { useEffect } from "react";
import ReferalsTable from "./components/table/ReferalsTable";
import {
  columnsDataComplex,
  referalTableData,
} from "../dataTables/variables/columnsData";
import tableDataComplex from "../dataTables/variables/tableDataComplex.json";
import { useDispatch, useSelector } from "react-redux";
import { useLocation } from "react-router-dom";
import { getAllReferals } from "actions/user";
import NoTableHistory from "components/card/NoTableHistory";

const Referals = () => {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = "gray.400";
  const bg = useColorModeValue("#F4F7FE", "navy.700");
  const { referals } = useSelector((s) => s.User);
  return (
    <Stack pt={{ base: "180px", md: "80px", xl: "80px" }} spacing={10}>
      {referals?.referrals?.direct?.length > 0 ? (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Direct
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.direct.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.direct}
            />
          </HStack>
        </VStack>
      ) : (
        <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
          <NoTableHistory
            name={"referrals history"}
            description={"referrals creates"}
          />
        </Stack>
      )}

      {referals?.referrals?.lv1?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 1
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv1.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv1}
            />
          </HStack>
        </VStack>
      )}

      {referals?.referrals?.lv2?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 2
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv2.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv2}
            />
          </HStack>
        </VStack>
      )}

      {referals?.referrals?.lv3?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 3
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv3.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv3}
            />
          </HStack>
        </VStack>
      )}

      {referals?.referrals?.lv4?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 4
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv4.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv4}
            />
          </HStack>
        </VStack>
      )}

      {referals?.referrals?.lv5?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 5
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv5.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv5}
            />
          </HStack>
        </VStack>
      )}

      {referals?.referrals?.lv6?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 6
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv6.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv6}
            />
          </HStack>
        </VStack>
      )}

      {referals?.referrals?.lv7?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 7
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv7.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv7}
            />
          </HStack>
        </VStack>
      )}

      {referals?.referrals?.lv8?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 8
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv8.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv8}
            />
          </HStack>
        </VStack>
      )}

      {referals?.referrals?.lv9?.length > 0 && (
        <VStack width="100%" alignItems={"flex-start"} spacing={1}>
          <Heading fontSize={"1.3rem"} fontWeight={"600"}>
            Level 9
          </Heading>
          <Text fontSize={"0.875rem"} fontWeight={"500"} color={"#A4ADC7"}>
            Total: {referals?.referrals?.lv9.length} affiliates
          </Text>
          <HStack width={"100%"}>
            <ReferalsTable
              columnsData={referalTableData}
              tableData={referals?.referrals?.lv9}
            />
          </HStack>
        </VStack>
      )}
    </Stack>
  );
};

export default Referals;
