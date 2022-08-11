import { Box, Button, Flex, Heading, Icon, Stack, Text, useColorModeValue } from "@chakra-ui/react";
import { activateAccount } from "actions/auth/auth";
import FixedPlugin from "components/fixedPlugin/FixedPlugin";
import Footer from "components/footer/FooterAuth";
import { SidebarContext } from "contexts/SidebarContext";
import React, { useEffect, useState } from "react";
import { FaChevronLeft } from "react-icons/fa";
import { useDispatch } from "react-redux";
import { NavLink, useHistory } from "react-router-dom";
import illustration from "assets/img/auth/auth.png";
import DefaultAuth from "../../../layouts/auth/Default";

const VerifyAccount = (props) => {
    const { children, illustrationBackground } = props;
  const textColor = useColorModeValue("navy.700", "white");
  const dispatch = useDispatch();
  const history = useHistory()

  const query = new URLSearchParams(props.location.search);
  console.log(
    "🚀 ~ file: index.jsx ~ line 54 ~ SignUp ~ query",
    query.get("token")
  );
  const token = query.get("token");

  useEffect(()=>{
    if(token != '')
    dispatch(activateAccount(token, history));
  
  },[])
  
    


  const [toggleSidebar, setToggleSidebar] = useState(false);
  const authBg = useColorModeValue("white", "navy.900");
  document.documentElement.dir = "ltr";
  return (
<DefaultAuth illustrationBackground={illustration} image={illustration}>
    <Box>
      <SidebarContext.Provider
        value={{
          toggleSidebar,
          setToggleSidebar,
        }}>
        <Box
          bg={authBg}
          float='right'
          minHeight='100vh'
          height='100%'
          position='relative'
          w='100%'
          transition='all 0.33s cubic-bezier(0.685, 0.0473, 0.346, 1)'
          transitionDuration='.2s, .2s, .35s'
          transitionProperty='top, bottom, width'
          transitionTimingFunction='linear, linear, ease'>

    {/* <Flex position='relative' h='max-content'>
    <Flex
      h={{
        sm: "initial",
        md: "unset",
        lg: "100vh",
        xl: "162vh",
      }}
      w='100%'
      maxW={{ md: "66%", lg: "1313px" }}
      mx='auto'
      pt={{ sm: "50px", md: "0px" }}
      px={{ lg: "30px", xl: "0px" }}
      ps={{ xl: "70px" }}
      justifyContent='start'
      direction='column'>
      <NavLink
        to='/admin'
        style={() => ({
          width: "fit-content",
          marginTop: "40px",
        })}>
        <Flex
          align='center'
          ps={{ base: "25px", lg: "0px" }}
          pt={{ lg: "0px", xl: "0px" }}
          w='fit-content'>
          <Icon
            as={FaChevronLeft}
            me='12px'
            h='13px'
            w='8px'
            color='secondaryGray.600'
          />
          <Text ms='0px' fontSize='sm' color='secondaryGray.600'>
            Back to Simmmple
          </Text>
        </Flex>
      </NavLink>
      


      <Box
        display={{ base: "none", md: "block" }}
        h='100%'
        minH='100vh'
        w={{ lg: "50vw", "2xl": "44vw" }}
        position='absolute'
        right='0px'>
        <Flex
          bg={`url(${illustrationBackground})`}
          justify='center'
          align='end'
          w='100%'
          h='100%'
          bgSize='cover'
          bgPosition='50%'
          position='absolute'
          borderBottomLeftRadius={{ lg: "120px", xl: "200px" }}></Flex>
      </Box>
      <Stack width={'100%'} py={4} pt={32}>
      <Footer />
      </Stack>
    </Flex>
    <FixedPlugin />
  </Flex> */}

  </Box>
</SidebarContext.Provider>
  </Box>
  </DefaultAuth> 
  );
};


export default VerifyAccount;
