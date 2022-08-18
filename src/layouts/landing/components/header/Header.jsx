import React from "react";
import { Button, Heading, HStack, Image, Stack, Text } from "@chakra-ui/react";
import logo from "../../../../assets/img/landing/logo.png";
import { useHistory } from "react-router-dom";

const Header = () => {
  const history = useHistory();

  return (
    <Stack
      bgColor={"#160847"}
      color={"white"}
      position={"relative"}
    >
      <HStack
        borderBottom={"1px"}
        borderColor={"#635895"}
        
        pb={"2"}
        marginTop={'0px !important'}
        justifyContent={"center"}
      >
        <Heading fontSize={"1.5rem"} fontWeight={"bold"}>
          TheFirstchoice - Growth that give you the Confidence
        </Heading>
      </HStack>
      <Stack
        width={"100%"}
        id={'myHeader'}
        className={'header'}
        direction={"row"}
        justifyContent={"space-between"}
        px={{ lg: 10, xl: 24 }}
        height={"140px"}
        py={2}
        marginTop={'0'}
      >
        <Image
          src={logo}
          width={"150px"}
          height={"auto"}
          objectFit={"contain"}
        />
        <HStack spacing={"10"}>
          <HStack>
            <Text>HOME</Text>{" "}
          </HStack>
          <HStack>
            <Text>ABOUT</Text>{" "}
          </HStack>
          <HStack>
            <Text>AFFILIATES</Text>{" "}
          </HStack>
          <HStack>
            <Text>CONTACT</Text>{" "}
          </HStack>
          <HStack>
            <Button
              borderWidth={"2px"}
              borderColor={"#f50"}
              borderRadius={"3xl"}
              px={"3.188rem"}
              py={"1.5rem"}
              bgGradient="linear(to-r, #750075, #e40015)"
              onClick={() => history.push("/auth/sign-in")}
            >
              Login
            </Button>
            <Button
              borderWidth={"2px"}
              borderColor={"#f50"}
              borderRadius={"3xl"}
              px={"3.188rem"}
              py={"1.5rem"}
              bgGradient="linear(to-r, #750075, #e40015)"
              onClick={() => history.push("/auth/sign-up")}
            >
              JOIN US
            </Button>
          </HStack>
        </HStack>
      </Stack>
    </Stack>
  );
};

export default Header;
