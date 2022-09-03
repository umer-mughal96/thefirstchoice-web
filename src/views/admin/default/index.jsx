// Chakra imports
import {
  Box,
  Icon,
  SimpleGrid,
  Stack,
  useColorModeValue,
  VStack,
  HStack,
  Text,
  Alert,
  AlertIcon,
  AlertTitle,
  AlertDescription,
} from "@chakra-ui/react";
// Custom components
import MiniStatistics from "components/card/MiniStatistics";
import IconBox from "components/icons/IconBox";
import React, { useEffect, useState } from "react";
import { AiOutlineDollarCircle, AiOutlineNodeExpand } from "react-icons/ai";
import { FaUserInjured, FaUsers, FaUsersSlash } from "react-icons/fa";
import {
  MdAddTask,
  MdBarChart,
  MdOutlineSupervisedUserCircle,
  MdPendingActions,
  MdPerson,
} from "react-icons/md";
import { RiLuggageDepositLine, RiNodeTree } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { memberships } from "constants/membership";

export default function UserReports(props) {
  // Chakra Color Mode
  const brandColor = useColorModeValue("brand.500", "white");
  const boxBg = useColorModeValue("secondaryGray.300", "whiteAlpha.100");
  const bgSecondary = useColorModeValue("#FCEAEA", "navy.700");
  const bg = useColorModeValue("white", "navy.800");
  const textColor = useColorModeValue("secondaryGray.900", "white");

  const { loading, user } = useSelector((state) => state.Auth);
  const { userAccount, referals, message } = useSelector((state) => state.User);
  const [remainingEarning, setRemainingEarning] = useState(0);

  console.log("remianing earning", remainingEarning);

  const dispatch = useDispatch();

  useEffect(() => {
    if (userAccount?.account) {
      const membership = memberships.find(
        (mem) => user?.membershipId == mem.membershipId
      );
      let total =
        user?.accLimit == "2x"
          ? membership?.packageAmount * 2
          : user?.accLimit == "5x"
          ? membership?.packageAmount * 5
          : 0;
      console.log(total);
      if (membership) {
        const remaining =
          +userAccount?.account?.referralEarning +
          +userAccount?.account?.myEarning;
        setRemainingEarning(total - remaining);
      } else {
        setRemainingEarning(0);
      }
    }
  }, [userAccount?.account]);

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      {message?.message && (
        <VStack width={"100%"} alignItems={"center"} py={10}>
          <VStack
            width={"70%"}
            py={"34px"}
            px={"26px"}
            background={bg}
            borderRadius={"20px"}
          >
              <Alert status="error" borderRadius={"0.358rem"} color={textColor}>
                <AlertIcon height={'30px'} width={'30px'}/>
                <AlertTitle fontSize={'1.2rem'}>Important Note!</AlertTitle>
                <AlertDescription fontWeight={'500'} fontSize={'1.1rem'}>
                {message?.message}
                </AlertDescription>
              </Alert>
          </VStack>
        </VStack>
      )}

      <Stack direction={{ base: "column", lg: "row" }} spacing="20px" mb="20px">
        <MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={<Icon w="48px" h="48px" as={MdPerson} color={brandColor} />}
            />
          }
          name={user?.fullName}
          memberSince={new Date(user?.createdAt).toLocaleDateString()}
          memberExpire={
            user?.activeMembershipRef
              ? new Date(user?.activeMembershipRef?.expiry).toLocaleDateString()
              : "None"
          }
          accountLimit={user?.accLimit}
          membershipStatus={user?.isMembershipActive}
        />

        <MiniStatistics
          startContent={
            <IconBox
              w="60px"
              h="60px"
              bg={boxBg}
              icon={
                <Icon
                  w="48px"
                  h="48px"
                  pr={1}
                  as={AiOutlineNodeExpand}
                  color={brandColor}
                />
              }
            />
          }
          name="Referal Link"
          referalLink={`www.thefirstchoice.org/auth/sign-up?ref=${user?.username}`}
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
                <Icon
                  w="48px"
                  h="48px"
                  as={AiOutlineDollarCircle}
                  color={brandColor}
                />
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
                <Icon
                  w="48px"
                  h="48px"
                  as={MdOutlineSupervisedUserCircle}
                  color={brandColor}
                />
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
                <Icon
                  w="42px"
                  h="432px"
                  as={RiLuggageDepositLine}
                  color={brandColor}
                />
              }
            />
          }
          name="AVAILABLE DEPOSITS"
          value={userAccount?.account?.totalDeposit}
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
                <Icon
                  w="48px"
                  h="48px"
                  as={MdPendingActions}
                  color={brandColor}
                />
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
              icon={<Icon w="46px" h="46px" as={FaUsers} color={brandColor} />}
            />
          }
          name="DIRECT REFERAL"
          value={referals?.directReferrals}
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
          value={referals?.indirectReferrals}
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
          value={remainingEarning}
        />
      </SimpleGrid>
    </Box>
  );
}
