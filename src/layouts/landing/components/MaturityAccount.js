import { Box, Heading, Image, Stack, Text } from "@chakra-ui/react";
import React from "react";
import Maturity1 from "../../../assets/img/landing/maturity1.png";
import Maturity2 from "../../../assets/img/landing/maturity2.png";
import Cross from "../../../assets/img/landing/cross.png";
import Arrow from "../../../assets/img/landing/arrow.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEquals, faPlus } from "@fortawesome/free-solid-svg-icons";

const MaturityAccount = () => {
  return (
    <Stack width={"100%"} direction={"column"} spacing={2} px={40} py={10}>
      <Heading fontSize={"2rem"} fontWeight={"700"} color={"#422AFB"}>
        MATURITY OF ACCOUNT
      </Heading>
      <Text color={"white"}>
        Account Matures when inome received is 3-times of capital investment
      </Text>
      <Stack direction={"row"} pt={8} justifyContent={'space-between'}>
        <Box height={"35px"} width={"10%"}>
          <Image src={Maturity1} />
        </Box>
        <Box width={"20%"}>
          <Image minWidth={"400px"} src={Arrow} />
        </Box>

        <Box height={"35px"} width={"10%"}>
          <Image minWidth={"130px"} src={Maturity2} />
        </Box>

        <Box width={"20%"}>
          <Image minWidth={"400px"} src={Arrow} />
        </Box>

        <Box height={"35px"} width={"10%"}>
          <Image minWidth={"160px"} src={Maturity1} />
        </Box>

        <Box width={"20%"}>
          <Image minWidth={"400px"} src={Arrow} />
        </Box>
        <Box height={"35px"} width={"10%"}>
          <Image minWidth={"80px"} src={Cross} />
        </Box>
      </Stack>
      <Stack direction={"row"} width={'100%'} justifyContent={'space-between'} alignItems={'flex-start'} pl={10} mt={'0px !important'}>
        <Heading color={'#422AFB'} fontWeight={'600'} fontSize={'1.5rem'}>X</Heading>
        <FontAwesomeIcon color="white" size="xl" icon={faPlus} />
        <Heading color={'#422AFB'} fontWeight={'600'} fontSize={'1.5rem'}>ALL TYPE OF INCOME</Heading>
        <FontAwesomeIcon color="white" size="xl" icon={faEquals} />
        
        <Stack direction={"column"} textAlign={'center'}>
          <Heading color={'#422AFB'} fontWeight={'600'} fontSize={'1.5rem'}>3X</Heading>
          <Text color={'#422AFB'}>(Including capital <br/> amount)</Text>
        </Stack>

        <Stack direction={"column"} textAlign={'center'}>
          <Heading color={'#422AFB'} fontWeight={'600'} fontSize={'1.5rem'}>INACTIVE</Heading>
          <Text color={'#422AFB'}>(No More Income) <br/> Activate By Adding Funds</Text>
        </Stack>
      </Stack>
      <Text color={"white"}>
        Note: at maturity, the account will be inactive for income only,
        MetaVest ecosystem transaction will remain active
      </Text>
    </Stack>
  );
};

export default MaturityAccount;
