import React, { useEffect, useState } from "react";
import { background, Button, Heading, HStack, Image, Stack, Text } from "@chakra-ui/react";
import logo from "../../../../assets/img/landing/logo.png";
import { useHistory } from "react-router-dom";

const Header = (props) => {
  const history = useHistory();

  // const query = new URLSearchParams(props.location.search);
  // const token = query.get("token");

  useEffect(() => {
    window.addEventListener("scroll", isSticky);
    return () => {
      window.removeEventListener("scroll", isSticky);
    };
  });

  /* Method that will fix header after a specific scrollable */
  const isSticky = (e) => {
    const header = document.querySelector(".header-section");
    const scrollTop = window.scrollY;
    scrollTop >= 60
      ? header.classList.add("is-sticky")
      : header.classList.remove("is-sticky");
  };

  return (
    <Stack bgColor={"#160847"} color={"white"}>
      <HStack
        borderBottom={"1px"}
        borderColor={"#635895"}
        pb={"2"}
        justifyContent={"center"}
      >
        <Heading fontSize={"1.5rem"} fontWeight={"bold"} pt={5}>
          TheFirstchoice - Growth that give you the Confidence
        </Heading>
      </HStack>
      <Stack
        width={"100%"}
        direction={"row"}
        justifyContent={"space-between"}
        px={{ lg: 10, xl: 24 }}
        marginTop={"0px !important"}
        className={'header-section d-none d-xl-block'}
        py={2}
      >
        <Image
          src={logo}
          width={"120px"}
          height={"auto"}
          objectFit={"contain"}
        />
        <HStack spacing={"10"}>
          <HStack>
            <Text >HOME</Text>{" "}
          </HStack>
          <HStack>
            <Text onClick={()=> document.getElementById('about').scrollIntoView()}>ABOUT</Text>{" "}
          </HStack>
          <HStack>
            <Text onClick={()=> document.getElementById('affiliates').scrollIntoView()}>AFFILIATES</Text>{" "}
          </HStack>
          <HStack>
            <Text onClick={()=> document.getElementById('contact').scrollIntoView()}>CONTACT</Text>{" "}
          </HStack>
          <HStack>
            <Button
              borderWidth={"2px"}
              borderColor={"#f50"}
              borderRadius={"3xl"}
              px={"3.188rem"}
              py={"1.5rem"}
              bgGradient="linear(to-r, #750075, #e40015)"
              _hover={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              _active={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              onClick={() => history.push("/auth/sign-in")}
            >
              LOGIN
            </Button>
            <Button
              borderWidth={"2px"}
              borderColor={"#f50"}
              borderRadius={"3xl"}
              px={"3.188rem"}
              py={"1.5rem"}
              bgGradient="linear(to-r, #750075, #e40015)"
              _hover={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              _active={{background: 'linear(to-r, #750075, #e40015)', opacity: '0.9'}}
              onClick={() => history.push("/auth/sign-up?ref=admin")}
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
