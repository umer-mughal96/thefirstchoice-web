import React from "react";

// Chakra imports
import { Flex, Heading, HStack, Image, useColorModeValue } from "@chakra-ui/react";


import Logo from '../../../assets/img/landing/logo.png'

export function SidebarBrand() {
  //   Chakra color mode
  let logoColor = useColorModeValue("navy.700", "white");
  const textColor = useColorModeValue("navy.700", "white");

  return (
    <Flex justifyContent={'center'} alignItems={'center'} direction='column'>
      <HStack width={'100%'} height={'170px'} justifyContent={'center'} alignItems={'center'} bg={'#111C44'} boxShadow={'8px 8px 15px #00000029;'} borderBottomLeftRadius={'50%'} borderBottomRightRadius={'50%'}>
      <Image src={Logo}/>
      </HStack>
    </Flex>
  );
}

export default SidebarBrand;
