// Chakra imports
import { Box, Button, Heading, HStack, ListItem, Stack, Text, UnorderedList, useColorModeValue } from "@chakra-ui/react";
// Custom components
import Card from "components/card/Card.js";
import React from "react";

export default function Information(props) {
  const { title, value, ...rest } = props;
  // Chakra Color Mode
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = "gray.400";
  const bg = useColorModeValue("white", "navy.700");
  return (
    <Card bg={bg} {...rest}>
      <Stack display={'flex'} flexDirection={'column'} alignItems={'center'} spacing={4}>
      <Heading color={textColorPrimary} fontWeight={'500'} fontSize={'1.5rem'}>BASIC NEW</Heading>
        
        <HStack height={'30px'} alignItems={'flex-end'} spacing={1}>
        
        <Text fontWeight='500' color={textColorSecondary} fontSize='md' pb={'4px'}>
          $
        </Text>
        <Text fontWeight='600' color={textColorSecondary} fontSize='md'>
          {true ? '30.00' : title} 
        </Text>

        </HStack>
        <Stack width={'100%'}>
        <UnorderedList width={'100%'} spacing={2}>
          <ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
          Daily Income : $0.30
          </ListItem>
          <ListItem color={textColorPrimary} fontWeight='500' fontSize='md' ml='0px'>
          Validity : 205 Days
          </ListItem>
        </UnorderedList>
        </Stack>
        {/* <Text color={textColorPrimary} fontWeight='500' fontSize='md'>
          {value}
        </Text> */}
        <Button
              fontSize="sm"
              variant="brand"
              fontWeight="500"
              w="100%"
              h="50"
              
            >
              Upgrade
            </Button>
      </Stack>
    </Card>
  );
}
