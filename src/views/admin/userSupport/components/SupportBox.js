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
  useToast
} from "@chakra-ui/react";
import { createSupportTicket } from "actions/user";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";

const SupportBox = () => {
  const textColor = useColorModeValue("navy.700", "white");
  const bgColor = useColorModeValue("white", "navy.700");

  const brandStars = useColorModeValue("brand.500", "brand.400");

  const { loading } = useSelector(state => state.User)
  const toast = useToast()

  const dispatch = useDispatch()
  const [userSupportObj, setUserSupportObj] = useState({
    question: "",
    subject: "",
    message: ''
  });

  console.log(
    "🚀 ~ file: index.jsx ~ line 61 ~ handler ~ obj",
    userSupportObj.question
  );
  // const tokenHandler = (e) => {
  // };
  
  const changeHandler = (e) => {
    setUserSupportObj({ ...userSupportObj, [e.target.name]: e.target.value });
  };

  

  const submitHandler = () => {
    if(!userSupportObj.question){
      toast({
        title: "Question Required",
        description: "Please select question!!",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      })
    }
    if(!userSupportObj.subject){
      toast({
        title: "Subject Required",
        description: "Please enter subject!",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      })
    }
    if(!userSupportObj.message){
      toast({
        title: "Message Required",
        description: "Please enter Message!",
        status: "error",
        duration: 3000,
        isClosable: true,
        position: "top",
      })
    }
    console.log('12222331')
    if(userSupportObj.question && userSupportObj.subject && userSupportObj.message){
      dispatch(createSupportTicket(userSupportObj))
    }
  };
  return (
    <Stack
      direction="column"
      w={{ base: "100%", md: "50%", lg: "45%" }}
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
          name='question'
          fontSize="0.875rem"
          fontWeight={"500"}
          color={textColor}
          _placeholder={{ color: "red !important" }}
          onChange={changeHandler}
          value={userSupportObj.question}
        >
          <option value="Payment Deposit">Payment Deposit</option>
          <option value="Fund">Fund</option>
          <option value="Membership">Membership</option>
          <option value="Payment Withdraw">Payment Withdraw</option>
          <option value="Earning">Earning</option>
          <option value="Refferal">Refferal</option>
          <option value="Other">Other</option>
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
          onChange={changeHandler}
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
          onChange={changeHandler}
          name='message'
          placeholder="Tell us more..."
          size="sm"
          mb={'24px'}
          border={'1px solid #e0e5f2'}
          borderRadius={'16px'}
        ></Textarea>

        <Button
        isLoading={loading}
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
