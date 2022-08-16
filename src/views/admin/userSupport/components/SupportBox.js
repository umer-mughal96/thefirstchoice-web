import {
  Button,
  FormControl,
  FormLabel,
  Input,
  InputGroup,
  InputLeftElement,
  Select,
  Stack,
  Text,
  Textarea,
  useColorModeValue,
} from "@chakra-ui/react";
import React, { useState } from "react";

const SupportBox = () => {
  const textColor = useColorModeValue("navy.700", "white");
  const bgColor = useColorModeValue("white", "navy.700");

  const brandStars = useColorModeValue("brand.500", "brand.400");

  const [userSupportObj, setUserSupportObj] = useState({
    token: "",
    subject: "",
    message: ''
  });

  console.log(
    "🚀 ~ file: index.jsx ~ line 61 ~ handler ~ obj",
    userSupportObj.token
  );
  const tokenHandler = (e) => {
    setUserSupportObj({ ...userSupportObj, [e.target.name]: e.target.value });
  };

  const changeHandler = () => {};

  const submitHandler = () => {
    console.log('User Support Data', userSupportObj)
  };
  return (
    <Stack
      direction="column"
      w={{ base: "40%" }}
      background={bgColor}
      borderRadius="20px"
      mx={{ base: "auto", lg: "unset" }}
      p={"20px"}
      alignItems={"flex-start"}
    >
      <Stack>
        <Text
          color={textColor}
          fontSize="22px"
          fontWeight="700"
          lineHeight="100%"
        >
          User Support
        </Text>
      </Stack>
      <FormControl flexDirection={"column"} py={4}>
        <FormLabel
          display="flex"
          ms="4px"
          fontSize="sm"
          fontWeight="500"
          color={textColor}
          mb="8px"
        >
          Question About<Text color={brandStars}>*</Text>
        </FormLabel>

        <Select
        mb={'16px'}
          borderRadius="16px"
          placeholder="Select"
          variant="outline"
          size="lg"
          name='token'
          fontSize="0.875rem"
          fontWeight={"500"}
          color={textColor}
          _placeholder={{ color: "red !important" }}
          onChange={tokenHandler}
          value={userSupportObj.token}
        >
          <option value="Option 1">Payment Deposit</option>
          <option value="Option 2">Membership</option>
          <option value="Option 3">Payment Withdraw</option>
          <option value="Option 4">Ads</option>
          <option value="Option 5">Earning</option>
          <option value="Option 6">Other</option>
        </Select>

        <FormLabel
          display="flex"
          ms="4px"
          fontSize="sm"
          fontWeight="500"
          color={textColor}
          mb="8px"
        >
          Subject<Text color={brandStars}>*</Text>
        </FormLabel>
        <Input
          isRequired={true}
          variant="auth"
          fontSize="sm"
          ms={{ base: "0px", md: "0px" }}
          type="text"
          name="subject"
          placeholder="Subject"
          mb="16px"
          fontWeight="500"
          size="lg"
          onChange={tokenHandler}
        />

        <FormLabel
          display="flex"
          ms="4px"
          fontSize="sm"
          fontWeight="500"
          color={textColor}
          mb="8px"
        >
          Message<Text color={brandStars}>*</Text>
        </FormLabel>
        <Textarea
          height={'350px'}
          onChange={tokenHandler}
          name='message'
          placeholder="Tell us more..."
          size="sm"
          mb={'24px'}
          border={'1px solid #e0e5f2'}
          borderRadius={'16px'}
        ></Textarea>

        <Button
          fontSize="sm"
          variant="brand"
          fontWeight="500"
          w="100%"
          h="50"
          onClick={submitHandler}
        >
          Submit
        </Button>
      </FormControl>
    </Stack>
  );
};

export default SupportBox;
