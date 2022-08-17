import { Box } from "@chakra-ui/react";
import React from "react";
import GeneralInformation from "../profile/components/General";

const Membership = () => {
	




  return (
    <Box pt={{ base: "130px", md: "80px", xl: "80px" }}>
    <GeneralInformation
      gridArea={{ base: "2 / 1 / 3 / 2", lg: "1 / 2 / 2 / 3" }}
      minH="365px"
      pe="20px"
    />
    </Box>
  );
};

export default Membership;
