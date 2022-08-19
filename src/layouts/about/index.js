import { Box, Heading, Image, Stack, Text } from "@chakra-ui/react";
import { faAddressBook } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React, { useState } from "react";
import AboutBg from "../../assets/img/landing/about-bg.jpg";


const index = () => {

  const [time, setTime] = useState()
  return (
    <Stack
      direction={"row"}
      marginTop={"0px !important"}
      background={"white"}
      py={10}
    >
      <Stack direction={"column"} width={"58%"} pl={40} spacing={4}>
        <Heading fontSize={"1.5rem"} fontWeight={"600"}>
          WELCOME TO <span style={{ color: "#422AFB" }}>TheFirstChoice</span>
        </Heading>
        <Heading fontWeight={"700"} fontSize={"3.125rem"} color={"#1B254B"}>
          A FEW WORDS ABOUT US
        </Heading>
        <Text color={"#a0aec0"} pr={8}>
          We exist to give Investors like you – who see opportunities where
          others don’t – earn profit from thousands of financial markets.
          <br />
          <br />
          We are a team of expert and experienced traders. In contrast to a
          single-source investment model, we diversify investments in multiple
          sources of income. Our expert traders and trusted Bots have proven
          strategies of 100% risk-free trades. Your success is important to us.
          So we’re on hand to help you achieve your profit goals, right from the
          moment you join. We distribute investment in:
          <br />
          <br />
          <div style={{ paddingLeft: "20px" }}>
            1.Gold & Stocks trading.
            <br />
            2.Forex Trading
            <br />
            3.Crypto trading
          </div>
          <br />
          MetaVest brand is authorized and regulated in the financial hub of
          United Kingdom. If you want to give us feedback please send an email
          at info@metavest3x.com.
        </Text>

        <Stack direction={"column"}>
          <Stack direction={"row"}>
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              height={"13rem"}
              padding={"10px"}
              spacing={4}
            >
              <Box rounded={"50%"} border={"1.5px solid #dcd5f7"} padding={2}>
                <Box
                  rounded={"50%"}
                  bg={"linear-gradient(90deg,#3b26db 1%,#7b19cb)"}
                  padding={3}
                >
                  <FontAwesomeIcon
                    size="2xl"
                    color="white"
                    icon={faAddressBook}
                  />
                </Box>
              </Box>
              <Text color={"#1B254B"} fontSize={"1.25rem"} fontWeight={"600"}>
                EXPERT TRADERS
              </Text>
            </Stack>
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              height={"13rem"}
              padding={"10px"}
              spacing={4}
            >
              <Box rounded={"50%"} border={"1.5px solid #dcd5f7"} padding={2}>
                <Box
                  rounded={"50%"}
                  bg={"linear-gradient(90deg,#3b26db 1%,#7b19cb)"}
                  padding={3}
                >
                  <FontAwesomeIcon
                    size="2xl"
                    color="white"
                    icon={faAddressBook}
                  />
                </Box>
              </Box>
              <Text color={"#1B254B"} fontSize={"1.25rem"} fontWeight={"600"}>
                EXPERT TRADERS
              </Text>
            </Stack>
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              height={"13rem"}
              padding={"10px"}
              spacing={4}
            >
              <Box rounded={"50%"} border={"1.5px solid #dcd5f7"} padding={2}>
                <Box
                  rounded={"50%"}
                  bg={"linear-gradient(90deg,#3b26db 1%,#7b19cb)"}
                  padding={3}
                >
                  <FontAwesomeIcon
                    size="2xl"
                    color="white"
                    icon={faAddressBook}
                  />
                </Box>
              </Box>
              <Text color={"#1B254B"} fontSize={"1.25rem"} fontWeight={"600"}>
                EXPERT TRADERS
              </Text>
            </Stack>
          </Stack>
          <Stack direction={"row"}>
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              height={"13rem"}
              padding={"10px"}
              spacing={4}
            >
              <Box rounded={"50%"} border={"1.5px solid #dcd5f7"} padding={2}>
                <Box
                  rounded={"50%"}
                  bg={"linear-gradient(90deg,#3b26db 1%,#7b19cb)"}
                  padding={3}
                >
                  <FontAwesomeIcon
                    size="2xl"
                    color="white"
                    icon={faAddressBook}
                  />
                </Box>
              </Box>
              <Text color={"#1B254B"} fontSize={"1.25rem"} fontWeight={"600"}>
                EXPERT TRADERS
              </Text>
            </Stack>
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              height={"13rem"}
              padding={"10px"}
              spacing={4}
            >
              <Box rounded={"50%"} border={"1.5px solid #dcd5f7"} padding={2}>
                <Box
                  rounded={"50%"}
                  bg={"linear-gradient(90deg,#3b26db 1%,#7b19cb)"}
                  padding={3}
                >
                  <FontAwesomeIcon
                    size="2xl"
                    color="white"
                    icon={faAddressBook}
                  />
                </Box>
              </Box>
              <Text color={"#1B254B"} fontSize={"1.25rem"} fontWeight={"600"}>
                EXPERT TRADERS
              </Text>
            </Stack>
            <Stack
              direction={"column"}
              justifyContent={"center"}
              alignItems={"center"}
              height={"13rem"}
              padding={"10px"}
              spacing={4}
            >
              <Box rounded={"50%"} border={"1.5px solid #dcd5f7"} padding={2}>
                <Box
                  rounded={"50%"}
                  bg={"linear-gradient(90deg,#3b26db 1%,#7b19cb)"}
                  padding={3}
                >
                  <FontAwesomeIcon
                    size="2xl"
                    color="white"
                    icon={faAddressBook}
                  />
                </Box>
              </Box>
              <Text color={"#1B254B"} fontSize={"1.25rem"} fontWeight={"600"}>
                EXPERT TRADERS
              </Text>
            </Stack>
          </Stack>
        </Stack>
      </Stack>
      <Stack direction={"row"} width={"42%"} height={"670px"}>
        <Image src={AboutBg} />
      </Stack>

      
    </Stack>
  );
};

export default index;
