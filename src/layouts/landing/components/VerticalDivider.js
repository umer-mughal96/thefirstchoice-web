import React from "react";
import { Stack,Divider,Center } from "@chakra-ui/react";

const VerticalDivider = () => {
  return (
    <Stack justifyContent={"center"}>
      <Center height={"80px"}>
        <Divider orientation={"vertical"} />
      </Center>
    </Stack>
  );
};

export default VerticalDivider;
