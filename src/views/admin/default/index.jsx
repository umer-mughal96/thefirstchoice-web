

// Chakra imports
import {
  Avatar,
  Box,
  Button,
  Flex,
  FormLabel,
  Icon,
  Select,
  SimpleGrid,
  Stack,
  useColorModeValue,
} from "@chakra-ui/react";
import { getUserAccount } from "actions/admin/admin";
import { getUser } from "actions/admin/admin";
import { getAllUsers } from "actions/auth/auth";
// Assets
import Usa from "assets/img/dashboards/usa.png";
// Custom components
import MiniCalendar from "components/calendar/MiniCalendar";
import MiniStatistics from "components/card/MiniStatistics";
import IconBox from "components/icons/IconBox";
import React, { useEffect, useState } from "react";
import {
  MdAddTask,
  MdAttachMoney,
  MdBarChart,
  MdFileCopy,
} from "react-icons/md";
import { useDispatch, useSelector } from "react-redux";




export default function UserReports(props) {
  // Chakra Color Mode
  const brandColor = useColorModeValue("brand.500", "white");
  const boxBg = useColorModeValue("secondaryGray.300", "whiteAlpha.100");

  const {loading, user} = useSelector(state => state.Auth)
  const { userAccount } = useSelector(state => state.Admin)

  

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getUserAccount());
  }, []);
  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      <Stack direction={"row"} spacing="20px" mb="20px">
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdBarChart} color={brandColor} />
              }
            />
          }
          name={user?.fullName}
          memberSince={user?.createdAt}
          memberExpire="0000-00-00"
          rank="Level 1"
        />
        

        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdBarChart} color={brandColor} />
              }
            />
          }
          name="Referal Link"
          referalLink={`http://thefirstchoice.org/?ref=${user?.username}`}
        />
      </Stack>
      <SimpleGrid
        columns={{ base: 1, md: 2, lg: 3, "2xl": 6 }}
        gap="20px"
        mb="20px"
      >
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdBarChart} color={brandColor} />
              }
            />
          }
          name="TOTAL BALANCE"
          value={userAccount?.account?.totalBalance}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdAttachMoney} color={brandColor} />
              }
            />
          }
          name="MY EARNING"
          value={userAccount?.account?.myEarning}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdAttachMoney} color={brandColor} />
              }
            />
          }
          name="REFERAL EARNING"
          value={userAccount?.account?.referralEarning}
        />
        
        <MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdAttachMoney} color={brandColor} />
              }
            />
          }
          name="AVAILABLE DEPOSITS"
          value={userAccount?.account?.availableDeposit}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdAttachMoney} color={brandColor} />
              }
            />
          }
          name="TOTAL WITHDRAW"
          value={userAccount?.account?.totalWithdraw}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdAttachMoney} color={brandColor} />
              }
            />
          }
          name="PENDING WITHDRAW"
          value={userAccount?.account?.pendingWithdraw}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdAddTask} color={brandColor} />
              }
            />
          }
          name="DIRECT REFERAL"
          value={userAccount?.account?.directReferral}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdAddTask} color={brandColor} />
              }
            />
          }
          name="INDIRECT REFERAL"
          value="3"
        />

<MiniStatistics
          startContent={
            <IconBox
              w="56px"
              h="56px"
              bg={boxBg}
              icon={
                <Icon w="50px" h="50px" as={MdAddTask} color={brandColor} />
              }
            />
          }
          name="REMAINING EARNING"
          value="$1000"
        />
      </SimpleGrid>

    </Box>
  );
}
