import { SearchIcon } from '@chakra-ui/icons';
import { Button, Heading, Image, Stack, Text, useColorModeValue } from '@chakra-ui/react'
import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import Logo from '../../../assets/img/landing/logo.png'
import CustomButton from './CustomButton';
import DefaultText from './DefaultText';

const Header = () => {

    const textColor = useColorModeValue("navy.700", "white");
  const textColorSecondary = "gray.400";
    const [showSearch, setShowSearch] = useState(false);
    const searchBarHandler = () => {
      setShowSearch(!showSearch);
    };

    const clickHandler = () =>{

    }
  return (
    <Stack
      direction={"row"}
      width={"100%"}
      marginTop={"0px !important"}
      py={4}
      pt={6}
      justifyContent={"space-between"}
      display={{ base: "none", md: "none", lg: "flex", xl: "flex" }}
    >
      <Stack
        direction={"row"}
        justifyContent={"space-between"}
        alignItems={"center"}
        
      >
       <Image width={'140px'} src={Logo}/> 
      </Stack>
      <Stack
        direction={"row"}
        justifyContent={"flex-end"}
        spacing={{ lg: 3, xl: 8 }}
      >
        <Stack direction={"row"} alignItems={"center"} spacing={8}>
        
          <DefaultText textName={'Home'}/>

          <DefaultText textName={'About Us'}/>
        
          <DefaultText textName={'Affiliates'}/>
          
          <DefaultText textName={'Contact Us'}/>

    
        </Stack>
        <Stack direction="row" spacing={6} alignItems="center">
          <CustomButton name={'Login'}/>
          <CustomButton name={'Register'}/>
        </Stack>
      </Stack>
    </Stack>
  )
}

export default Header