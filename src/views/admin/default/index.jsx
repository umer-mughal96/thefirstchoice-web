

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
import { useDispatch } from "react-redux";
import CheckTable from "views/admin/default/components/CheckTable";
import ComplexTable from "views/admin/default/components/ComplexTable";
import DailyTraffic from "views/admin/default/components/DailyTraffic";
import PieCard from "views/admin/default/components/PieCard";
import Tasks from "views/admin/default/components/Tasks";
import TotalSpent from "views/admin/default/components/TotalSpent";
import WeeklyRevenue from "views/admin/default/components/WeeklyRevenue";
import {
  columnsDataCheck,
  columnsDataComplex,
} from "views/admin/default/variables/columnsData";
import tableDataCheck from "views/admin/default/variables/tableDataCheck.json";
import tableDataComplex from "views/admin/default/variables/tableDataComplex.json";




export default function UserReports(props) {
  // Chakra Color Mode
  const brandColor = useColorModeValue("brand.500", "white");
  const boxBg = useColorModeValue("secondaryGray.300", "whiteAlpha.100");

  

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
          name="Umer1234"
          memberSince="2022-07-29"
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
          referalLink="http://workxon.com/?ref=Ali12345"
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
          value="$350.4"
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
          value="$642.39"
        />
        {/* <MiniStatistics growth="+23%" name="Sales" value="$574.34" /> */}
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
          value="$642.39"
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
          value="2935"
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
          value="2935"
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
          value="2935"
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
          value="2"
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
