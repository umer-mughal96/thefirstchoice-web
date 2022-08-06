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
} from "@chakra-ui/react";
// Custom components
import Card from "components/card/Card.js";
// Custom icons
import React from "react";

const Default = (props) => {
  const { startContent, endContent, name, growth, value, rank, memberSince, memberExpire, referalLink } = props;
  const textColor = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = "secondaryGray.600";

  return (
    <Card py='15px'>
      <Flex
        my='auto'
        h='100%'
        align={{ base: "center", xl: "start" }}
        justify={{ base: "center", xl: "center" }}
        >
        {startContent}


        <Stat my={rank || referalLink ? '0' : 'auto'} ms={startContent ? "8px" : "0px"} pl={4} >
          <StatLabel
            lineHeight='100%'
            color={rank || referalLink ? textColor : textColorSecondary}
            fontSize={{
              base: rank || referalLink ? "2xl" : "sm",
            }}
            fontWeight={'500'}>
            {name}
          </StatLabel>


            {rank && 

          <VStack alignItems={'flex-start'} py={2}>
          <StatNumber
            color={textColorSecondary}
            fontSize={{
              base: rank || referalLink ? "sm" : "2xl",
            }}
            fontWeight={'500'}>
            Member Since : {memberSince}
          </StatNumber>
          

          <StatNumber
            color={rank || referalLink ? textColorSecondary : textColor}
            fontSize={{
              base: rank || referalLink ? "sm" : "2xl",
            }}
            fontWeight={'500'}>
            Membership : Default (Expires {memberExpire} ) 
          </StatNumber>

      
          <StatNumber
            color={rank || referalLink ? textColorSecondary : textColor}
            fontSize={{
              base: rank || referalLink ? "sm" : "2xl",
            }}
            fontWeight={'500'}>
            Rank : {rank}
          </StatNumber> 
          </VStack>
}

          {referalLink &&
          <VStack alignItems={'flex-start'} py={2}> 
          <StatNumber
            color={referalLink ? textColorSecondary : textColor}
            fontSize={{
              base: referalLink ? "sm" : "2xl",
            }}
              fontWeight={'500'}>
            {referalLink} 
          </StatNumber>
          </VStack>
          }

          <StatNumber
            color={textColor}
            fontSize={{
              base: "2xl",
            }}>
            {value}
          </StatNumber>
          {growth ? (
            <Flex align='center'>
              <Text color='green.500' fontSize='xs' fontWeight='700' me='5px'>
                {growth}
              </Text>
              <Text color='secondaryGray.600' fontSize='xs' fontWeight='400'>
                since last month
              </Text>
            </Flex>
          ) : null}
        </Stat>
        <Flex ms='auto' w='max-content'>
          {endContent}
        </Flex>
      </Flex>
    </Card>
  );
}

export default Default
