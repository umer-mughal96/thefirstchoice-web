// Chakra imports
import {
  Box,
  Grid,
  HStack,
  List,
  ListIcon,
  ListItem,
  Stack,
  Text,
  UnorderedList,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";

// Custom components
import Banner from "views/admin/profile/components/Banner";
import Storage from "views/admin/profile/components/Storage";
import Upload from "views/admin/profile/components/Upload";

// Assets
import banner from "assets/img/auth/banner.png";
import avatar from "assets/img/avatars/avatar4.png";
import React, { useState } from "react";
import Card from "components/card/Card";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser } from "@fortawesome/free-regular-svg-icons";
import {
  faCircleDollarToSlot,
  faDollarSign,
  faLock,
  faUserAlt,
} from "@fortawesome/free-solid-svg-icons";
import EditProfile from "./components/EditProfile";
import ChangePassword from "./components/ChangePassword";
import PaymentAccounts from "./components/PaymentAccounts";

export default function Overview() {
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const [openedTabName, setOpenedTabName] = useState("General");
  console.log(
    "🚀 ~ file: index.jsx ~ line 41 ~ Overview ~ openedTabName",
    openedTabName
  );

  const getTabName = (val) => {
    setOpenedTabName(val);
  };

  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
      {/* Main Fields */}
      <Stack direction={{base: 'column',md: 'row'}} width={"100%"} alignItems={"flex-start"}>
        <VStack width={{base: "100%",md: "25%"}}>
          <UnorderedList width={"100%"} flexDirection={"column"} pr={4}>
            <ListItem
              borderRadius={"16px"}
              listStyleType={"none"}
              px={5}
              py={3}
              mt="12px"
              display={"flex"}
              flexDirection={"row"}
              backgroundColor={openedTabName == "General" ? "#7551ff" : ""}
              color={textColorPrimary}
              _active={{ color: "#121212", backgroundColor: "#7551ff" }}
              _hover={{ color: "#121212", backgroundColor: "#7551ff" }}
              cursor={"pointer"}
              onClick={() => getTabName("General")}
            >
              <FontAwesomeIcon size="lg" icon={faUserAlt} />
              <Text fontWeight={"600"} pl={4}>
                General
              </Text>
            </ListItem>

            <ListItem
              borderRadius={"16px"}
              listStyleType={"none"}
              px={5}
              py={3}
              display={"flex"}
              mt="12px"
              flexDirection={"row"}
              onClick={() => getTabName("Change Password")}
              color={textColorPrimary}
              backgroundColor={
                openedTabName == "Change Password" ? "#7551ff" : ""
              }
              _hover={{ color: "#121212", backgroundColor: "#7551ff" }}
              cursor={"pointer"}
            >
              <FontAwesomeIcon size="lg" icon={faLock} />

              <Text fontWeight={"600"} pl={4}>
                Change Password
              </Text>
            </ListItem>

            <ListItem
              borderRadius={"16px"}
              listStyleType={"none"}
              px={5}
              py={3}
              mt="12px"
              display={"flex"}
              flexDirection={"row"}
              color={textColorPrimary}
              backgroundColor={
                openedTabName == "Payment Accounts" ? "#7551ff" : ""
              }
              _hover={{ color: "#121212", backgroundColor: "#7551ff" }}
              cursor={"pointer"}
              onClick={() => getTabName("Payment Accounts")}
            >
              <FontAwesomeIcon size="lg" icon={faCircleDollarToSlot} />

              <Text fontWeight={"600"} pl={4}>
                Payment Accounts
              </Text>
            </ListItem>
          </UnorderedList>
        </VStack>
        <Card
          width={{base: "100%",md: "75%"}}
          mb={{ base: "0px", "2xl": "20px" }}
          gridArea={{ base: "2 / 1 / 3 / 2", lg: "1 / 2 / 2 / 3" }}
          pe="20px"
        >
          {openedTabName == "General" ? (
            <EditProfile />
          ) : openedTabName == "Change Password" ? (
            <ChangePassword />
          ) : (
            <PaymentAccounts />
          )}
        </Card>
      </Stack>
    </Box>
  );
}
