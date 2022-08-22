// Chakra imports
// Chakra imports
import {
  Flex,
  Stat,
  StatLabel,
  StatNumber,
  useColorModeValue,
  Text,
  VStack,
  Button,
  HStack,
  Stack,
  useToast,
} from "@chakra-ui/react";
import { faCheck, faCopy } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// Custom components
import Card from "components/card/Card.js";
// Custom icons
import React, { useEffect, useState } from "react";
import CopyToClipboard from "react-copy-to-clipboard";

const Default = (props) => {
  const toast = useToast();
  const {
    startContent,
    endContent,
    name,
    growth,
    value,
    rank,
    memberSince,
    memberExpire,
    referalLink,
    accountLimit,
    membershipStatus,
  } = props;
  const textColor = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = "secondaryGray.600";
  const boxBg = useColorModeValue("secondaryGray.300", "whiteAlpha.100");

  const [copyText, setCopyText] = useState(false);

  const [copyIcon, setCopyIcon] = useState(faCopy);
  useEffect(() => {
    if (copyIcon == faCheck) {
      setTimeout(() => {
        setCopyIcon(faCopy);
      }, [3000]);
    }
  }, [copyIcon]);

  return (
    <Card py="15px">
      <Flex
        my="auto"
        h="100%"
        align={{ base: "flex-start" }}
        justify={{ base: "center", xl: "center" }}
      >
        {startContent}

        <Stat
          my={rank || referalLink ? "0" : "auto"}
          ms={startContent ? "8px" : "0px"}
          pl={4}
        >
          <StatLabel
            lineHeight="100%"
            color={memberSince || referalLink ? textColor : textColorSecondary}
            fontSize={{
              base: memberSince || referalLink ? "2xl" : "sm",
            }}
            fontWeight={"500"}
          >
            {name}
          </StatLabel>

          {memberSince && (
            <VStack alignItems={"flex-start"} py={2}>
              <StatNumber
                color={textColorSecondary}
                fontSize={{
                  base: "sm",
                }}
                fontWeight={"500"}
              >
                Member Since : {memberSince}
              </StatNumber>

              <StatNumber
                color={
                  memberSince || referalLink ? textColorSecondary : textColor
                }
                fontSize={{
                  base: "sm",
                }}
                fontWeight={"500"}
              >
                Membership :{" "}
                {membershipStatus == false
                  ? "No membership"
                  : memberExpire !== "None"
                  ? `(Expires ${memberExpire})`
                  : "Expired"}
              </StatNumber>
              <StatNumber
                color={textColorSecondary}
                fontSize={{
                  base: "sm",
                }}
                fontWeight={"500"}
              >
                Account Limit :{" "}
                {accountLimit ? accountLimit : "to unlock (Buy Package)"}
              </StatNumber>
            </VStack>
          )}

          {referalLink && (
            <HStack
              alignItems={"flex-start"}
              justifyContent={"space-between"}
              py={2}
              pr={{ base: "0px", md: 10 }}
            >
              <StatNumber
                color={referalLink ? textColorSecondary : textColor}
                fontSize={{
                  base: referalLink ? "sm" : "2xl",
                }}
                fontWeight={"500"}
              >
                {referalLink}
              </StatNumber>
              <Stack
                width={"max-content"}
                p={2}
                borderRadius={"50%"}
                bg={boxBg}
              >
                <CopyToClipboard
                  text={referalLink}
                  onCopy={() => setCopyText(true)}
                >
                  <FontAwesomeIcon
                    size="lg"
                    color={copyIcon == faCheck ? "green" : "#A6B1D2"}
                    onClick={() => {
                      if(copyText){
                      toast({
                        title: "Copied!",
                        description: "Link copied to clipboard.",
                        status: "success",
                        duration: 3000,
                        isClosable: true,
                        position: "top",
                      })
                      setCopyIcon(faCheck);
                    }
                    }}
                    icon={copyIcon}
                  />
                </CopyToClipboard>
              </Stack>
            </HStack>
          )}

          {value >= 0 ? (
            <StatNumber
              color={textColor}
              fontSize={{
                base: "2xl",
              }}
            >
              {value}
            </StatNumber>
          ) : (
            ""
          )}
        </Stat>
      </Flex>
    </Card>
  );
};

export default Default;
