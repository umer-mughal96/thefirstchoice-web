import { Stack, Text } from "@chakra-ui/react";
import React from "react";

const TriangleArrow = () => {
  return (
    <Stack direction={"row"}>
      <Stack
        direction={"row"}
        height={"80px"}
        borderTop={"40px solid transparent"}
        borderLeft={"30px solid #220e78"}
        borderBottom={"40px solid transparent"}
        background={"#fb9516"}
        borderRight={"50px solid #fb9516"}
        float={"left"}
        color={"white"}
        textAlign={"center"}
        lineHeight={"3px"}
      >
        <Text>May 2022</Text>
      </Stack>
      <Stack
        marginLeft={"0px !important"}
        borderTop={"40px solid transparent"}
        borderLeft={"50px solid #fb9516"}
        borderBottom={"40px solid transparent"}
        float={"left"}
      ></Stack>
    </Stack>
  );
};

export default TriangleArrow;
