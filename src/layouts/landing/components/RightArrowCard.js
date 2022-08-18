import React from "react";
import {HStack, Text} from '@chakra-ui/react'

const RightArrowCard = ({cardBg, cardDate}) => {
  return (
    <HStack>
      <HStack
        width={"max-content"}
        height={"80px"}
        borderTop={"40px solid transparent"}
        borderLeft={"30px solid #220e78"}
        borderBottom={"40px solid transparent"}
        background={cardBg}
        borderRight={`50px solid ${cardBg}`}
        color={"white"}
        lineHeight={"3px"}
        textAlign={"center"}
      >
        <Text>{cardDate}</Text>
      </HStack>
      <HStack
        marginLeft={"0px !important"}
        borderTop={"40px solid transparent"}
        borderLeft={`50px solid ${cardBg}`}
        borderBottom={"40px solid transparent"}
        float={"left"}
      >
        Fund
      </HStack>
    </HStack>
  );
};

export default RightArrowCard;
