import React from "react";

// Chakra imports
import { Flex, Heading, HStack, Image, useColorModeValue } from "@chakra-ui/react";

// Custom components
import { HorizonLogo } from "components/icons/Icons";
import { HSeparator } from "components/separator/Separator";

import Logo from '../../../assets/img/landing/logo.png'

export function SidebarBrand() {
  //   Chakra color mode
  let logoColor = useColorModeValue("navy.700", "white");
  const textColor = useColorModeValue("navy.700", "white");

  return (
    <Flex justifyContent={'center'} alignItems={'center'} direction='column'>
      <HStack width={'100%'} justifyContent={'center'} alignItems={'center'} bg={'#111C44'} borderBottomLeftRadius={'50%'} borderBottomRightRadius={'50%'}>
      <Image src={Logo} width={'190px'} height={'170px'}/>
      </HStack>
    </Flex>
  );
}

export default SidebarBrand;
