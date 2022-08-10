import {
    Avatar,
  Button,
  FormControl,
  FormLabel,
  HStack,
  Input,
  InputGroup,
  Stack,
  Text,
  useColorModeValue,
  VStack,
  WrapItem,
} from "@chakra-ui/react";
import React from "react";

const EditProfile = () => {
  const textColor = useColorModeValue("navy.700", "white");
  const bgColor = useColorModeValue("white", "navy.800");
  const bgField = useColorModeValue("#F4F7FE", "navy.700");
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
        <HStack spacing={6}>
            <WrapItem>
            <Avatar size='xl' name='Dan Abrahmov' src='https://bit.ly/dan-abramov' />
            </WrapItem>
            <VStack alignItems={'flex-start'}>
            <Button
            fontSize="sm"
            variant="brand"
            fontWeight="500"
            w="max-content"
            px={4}
            py={2}
            //   onClick={submitHandler}
          >
            Upload
          </Button>
          <Text
            color={textColor}
            fontSize="14px"
            fontWeight="500"
            lineHeight="100%"
          >
            Allowed JPG or PNG. Max size of 2 MB
          </Text>
          </VStack>
        </HStack>
        <FormControl flexDirection={"column"} pt={2}>
          <HStack width={"100%"}>
            <VStack width={"50%"} alignItems={"flex-start"}>
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                
                name="amount"
              >
                Username
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <Input
                  isRequired={true}
                  isDisabled
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="number"
                  name="amount"
                  placeholder="Wallett Address by Admin"
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  bg={bgField}
                  // onChange={changeHandler}
                />
              </InputGroup>
            </VStack>

            <VStack width={"50%"} alignItems={"flex-start"}>
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                
                name="amount"
              >
                Email
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <Input
                  isRequired={true}
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="number"
                  name="amount"
                  placeholder="Copy"
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  bg={bgField}
                  // onChange={changeHandler}
                />
              </InputGroup>
            </VStack>
          </HStack>

          <HStack width={"100%"}>
            <VStack width={"50%"} alignItems={"flex-start"}>
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                
                name="amount"
              >
                Full Name
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <Input
                  isRequired={true}
                  isDisabled
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="number"
                  name="amount"
                  placeholder="Wallett Address by Admin"
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  // onChange={changeHandler}
                />
              </InputGroup>
            </VStack>

            <VStack width={"50%"} alignItems={"flex-start"}>
              <FormLabel
                display="flex"
                ms="4px"
                fontSize="sm"
                fontWeight="500"
                color={textColor}
                
                name="amount"
              >
                Phone No.
              </FormLabel>
              <InputGroup
                display={"flex"}
                flexDirection={"row"}
                alignItems={"center"}
              >
                <Input
                  isRequired={true}
                  variant="auth"
                  fontSize="sm"
                  ms={{ base: "0px", md: "0px" }}
                  type="number"
                  name="amount"
                  placeholder="Copy"
                  mb="24px"
                  fontWeight="500"
                  size="lg"
                  // onChange={changeHandler}
                />
              </InputGroup>
            </VStack>
          </HStack>


          <Button
            fontSize="sm"
            variant="brand"
            fontWeight="500"
            w="100%"
            h="50"
            mb="24px"
            //   onClick={submitHandler}
          >
            Save Changes
          </Button>
        </FormControl>
        <Stack>
        </Stack>
      </Stack>
    </HStack>
  );
};

export default EditProfile;
