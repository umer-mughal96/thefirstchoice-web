import { Box, Button, Flex, Heading, useColorModeValue } from "@chakra-ui/react";
import { activateAccount } from "actions/auth/auth";
import React from "react";
import { useDispatch } from "react-redux";
import { useHistory } from "react-router-dom";

const VerifyAccount = (props) => {
  const textColor = useColorModeValue("navy.700", "white");
  const dispatch = useDispatch();
  const history = useHistory()

  const query = new URLSearchParams(props.location.search);
  console.log(
    "🚀 ~ file: index.jsx ~ line 54 ~ SignUp ~ query",
    query.get("token")
  );
  const token = query.get("token");
  const submitHandler = () => {
    if(token != '')
    dispatch(activateAccount(token, history));
  };
  return (
    <Flex
      maxW={{ base: "100%", md: "max-content" }}
      w="100%"
      mx={{ base: "auto", lg: "0px" }}
      me="auto"
      h="100%"
      alignItems="start"
      justifyContent="center"
      mb={{ base: "30px", md: "60px" }}
      px={{ base: "25px", md: "0px" }}
      mt={{ base: "40px", md: "8vh" }}
      flexDirection="column"
    >
      <Box me="auto" mb={6}>
        <Heading color={textColor} fontSize="36px" mb="10px">
          Sign In
        </Heading>
      </Box>

      <Button
        fontSize="sm"
        variant="brand"
        fontWeight="500"
        w="100%"
        h="50"
        mb="24px"
        onClick={submitHandler}
      >
        Verify Account
      </Button>
    </Flex>
  );
};

export default VerifyAccount;
