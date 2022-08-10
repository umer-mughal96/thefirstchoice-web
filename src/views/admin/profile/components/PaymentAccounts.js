import {
  Button,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Stack,
  useColorModeValue,
  VStack,
} from "@chakra-ui/react";
import React from "react";

const PaymentAccounts = () => {
  const textColor = useColorModeValue("navy.700", "white");
  const bgColor = useColorModeValue("white", "navy.800");

  const changeHandler = () =>{

  }
  const submitHandler = () =>{

  }
  return (
    <HStack width={"100%"} spacing={6} alignItems={"flex-start"}>
      <Stack
        direction="column"
        w={{ base: "100%" }}
        background={bgColor}
        borderRadius="20px"
        p={"10px"}
        alignItems={"flex-start"}
        spacing={4}
      >
        <FormControl flexDirection={"column"} pt={2}>
          
            <VStack alignItems={"flex-start"} mb={'24px'}>
              <FormLabel
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                display="flex"
              >
                USDT (TRC20) (Deposit Wallet Address: TRC20)
              </FormLabel>

              <Input
                isRequired={true}
                fontSize="sm"
                placeholder="USDT (TRC20)"
                name="text"
                mb="24px"
                size="lg"
                variant="auth"
                onChange={changeHandler}
              />
            </VStack>

          <Button
            fontSize="sm"
            variant="brand"
            fontWeight="500"
            w="100%"
            h="50"
            onClick={submitHandler}
          >
            Save Changes
          </Button>
        </FormControl>
      </Stack>
    </HStack>
  );
};

export default PaymentAccounts;
