import React from "react";

// Chakra imports
import { Flex, Heading, useColorModeValue } from "@chakra-ui/react";

// Custom components
import { HorizonLogo } from "components/icons/Icons";
import { HSeparator } from "components/separator/Separator";

export function SidebarBrand() {
  //   Chakra color mode
  let logoColor = useColorModeValue("navy.700", "white");
  const textColor = useColorModeValue("navy.700", "white");

  return (
    <Flex justifyContent={'center'} pl={8} direction='column' height={'50px'}>
      <Heading color={textColor} fontSize='1.5rem' h={'26px'} w='175px' my='32px'>The First Choice</Heading>
      <HSeparator mb='20px' />
    </Flex>
  );
}

export default SidebarBrand;
