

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
import { getUserAccount } from "actions/user";
import { getUser } from "actions/user";
import { getAllUsers } from "actions/auth";
// Assets
import Usa from "assets/img/dashboards/usa.png";
// Custom components
import MiniCalendar from "components/calendar/MiniCalendar";
import MiniStatistics from "components/card/MiniStatistics";
import IconBox from "components/icons/IconBox";
import React, { useEffect, useState } from "react";
import { AiOutlineDollarCircle, AiOutlineNodeExpand } from "react-icons/ai";
import { FaUserInjured, FaUsers, FaUsersSlash } from "react-icons/fa";
import {
  MdAddTask,
  MdAttachMoney,
  MdBarChart,
  MdFileCopy,
  MdOutlinePending,
  MdOutlinePerson,
  MdOutlinePersonalInjury,
  MdOutlineSupervisedUserCircle,
  MdPendingActions,
  MdPerson,
} from "react-icons/md";
import { RiLuggageDepositLine, RiNodeTree } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";




export default function UserReports(props) {
  // Chakra Color Mode
  const brandColor = useColorModeValue("brand.500", "white");
  const boxBg = useColorModeValue("secondaryGray.300", "whiteAlpha.100");

  const {loading, user} = useSelector(state => state.Auth)
  const { userAccount } = useSelector(state => state.User)

//new changes
  // const myearning = null;
  // const referalEarning = null;
  // const totalEarning = null;

  // totalEarning = myearning + referalEarning

  

  const dispatch = useDispatch();
  useEffect(() => {
    dispatch(getUserAccount());
  }, []);
  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      <Stack direction={{base: 'column', lg: "row"}} spacing="20px" mb="20px">
        <MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="48px" h="48px" as={MdPerson} color={brandColor} />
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
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="48px" h="48px" pr={1} as={AiOutlineNodeExpand} color={brandColor} />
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
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="48px" h="48px" as={MdBarChart} color={brandColor} />
              }
            />
          }
          name="TOTAL BALANCE"
          value={userAccount?.account?.totalBalance}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="48px" h="48px" as={AiOutlineDollarCircle} color={brandColor} />
              }
            />
          }
          name="MY EARNING"
          value={userAccount?.account?.myEarning}
        />
        <MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="48px" h="48px" as={MdOutlineSupervisedUserCircle} color={brandColor} />
              }
            />
          }
          name="REFERAL EARNING"
          value={userAccount?.account?.referralEarning}
        />
        
        <MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="42px" h="432px" as={RiLuggageDepositLine} color={brandColor} />
              }
            />
          }
          name="AVAILABLE DEPOSITS"
          value={userAccount?.account?.availableDeposit}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="48px" h="48px" as={MdAddTask} color={brandColor} />
              }
            />
          }
          name="TOTAL WITHDRAW"
          value={userAccount?.account?.totalWithdraw}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="48px" h="48px" as={MdPendingActions} color={brandColor} />
              }
            />
          }
          name="PENDING WITHDRAW"
          value={userAccount?.account?.pendingWithdraw}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="46px" h="46px" as={FaUsers} color={brandColor} />
              }
            />
          }
          name="DIRECT REFERAL"
          value={userAccount?.account?.directReferral}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="43px" h="43px" as={FaUsersSlash} color={brandColor} />
              }
            />
          }
          name="INDIRECT REFERAL"
          value={2}
        />

<MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon w="48px" h="48px" as={MdAddTask} color={brandColor} />
              }
            />
          }
          name="REMAINING EARNING"
          value={100}
        />
      </SimpleGrid>

    </Box>
  );
}
