import { Stack, Heading, useDisclosure, Button, HStack } from "@chakra-ui/react";
import React from "react";
import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerOverlay,
  DrawerContent,
  Link,
  Image
} from "@chakra-ui/react";
import bannerImg from "../../../../assets/img/landing/logo.png";
import { BarIcon, CrossIcon, FacebookIcon, InstagramIcon, SearchIcon, TwitterIcon, YoutubeIcon } from "../Icons/index";
import { useHistory } from "react-router-dom";

const MobileHeader = () => {
  const history = useHistory();
  const { isOpen, onOpen, onClose } = useDisclosure();
  return (
    <Stack
      direction={"row"}
      height={"110px"}
      justifyContent={"space-between"}
      backgroundColor={"#1C1646"}
      alignItems={"center"}
      px={{base: 4, md: 8}}
      display={{ base: "flex", md: "flex", lg: "none", xl: "none" }}
      marginTop={"0px !important"}
    >
      <Stack
        direction={"row"}
        spacing={8}
        marginTop={"0px !important"}
        alignItems={"center"}
      >
        <Link href={"/"}>
          <Stack
            width={"212px"}
            height={"100%"}
            direction={"row"}
            alignItems={"flex-end"}
            onClick={onClose}
          >
            <Image width={'100px'} src={bannerImg} />
          </Stack>
        </Link>
      </Stack>
      <Stack width={'max-content'} padding={2} border={'1px solid rgba(0,0,0,.1)'} borderRadius={'14px'}>
        <BarIcon onClick={onOpen} />
        </Stack>
      {/* <Stack>
        <SearchIcon />
      </Stack> */}

      {/* Drawer Area */}

      <Drawer isOpen={isOpen} placement="top" size={"full"} onClose={onClose}>
        <DrawerOverlay />
        <DrawerContent>
          <DrawerHeader padding={0}>
            <Stack
              direction={"row"}
              height={"110px"}
              justifyContent={"space-between"}
              backgroundColor={"#1C1646"}
              alignItems={"center"}
              px={4}
            >
              <Stack
                direction={"row"}
                spacing={8}
                alignItems={"center"}
                marginTop={"0px !important"}
              >                
                <Link href={"/"}>
                  <Stack
                    width={"212px"}
                    height={"100%"}
                    direction={"row"}
                    alignItems={"flex-end"}
                  >
                    <Image width={'100px'} src={bannerImg} />
                  </Stack>
                </Link>
              </Stack>
            
            <Stack width={'max-content'} padding={2} border={'2px solid orange'} borderRadius={'14px'}>
              <CrossIcon onClick={onClose} />
            </Stack>
            </Stack>
          </DrawerHeader>

          <DrawerBody
            backgroundColor={"#1C1646"}
            boxShadow={"inset 0px 4px 5px rgb(107 114 128 / 25%)"}
          >
            <Stack pt={4} spacing={16}>
              <Stack
                direction={"column"}
                width={"100%"}
                spacing={4}
                color={"#F4F6F7"}
              >
                {/* <Link href={"/about"}> */}
                  <Heading
                    fontSize={"20px"}
                    _hover={{ color: "#3B82F6" }}
                    _active={{ color: "#6B7280" }}
                    onClick={onClose}
                  >
                    HOME
                  </Heading>
                {/* </Link> */}
                {/* <Link href={"/contact"}> */}
                  <Heading
                    fontSize={"20px"}
                    _hover={{ color: "#3B82F6" }}
                    _active={{ color: "#6B7280" }}
                    onClick={onClose}
                  >
                    ABOUT
                  </Heading>
                {/* </Link> */}
                {/* <Link href={"/french"}> */}
                  <Heading
                    fontSize={"20px"}
                    _hover={{ color: "#3B82F6" }}
                    _active={{ color: "#6B7280" }}
                    onClick={onClose}
                  >
                    AFFILIATES
                  </Heading>
                {/* </Link> */}
                <Heading
                  fontSize={"20px"}
                  _hover={{ color: "#3B82F6" }}
                  _active={{ color: "#6B7280" }}
                  onClick={onClose}
                >
                  CONTACT
                </Heading>
                
                <Stack direction={{base: 'column', md: 'row'}} >

                <Button width={'max-content'} backgroundImage={'-webkit-linear-gradient(169deg,#e40015,#750075)'} padding={'1.538rem 5.188rem'} border={'.125rem solid #f50'} borderRadius={'1.563rem'} color={'snow'} onClick={()=> history.push('/auth/sign-in')}>
                    LOGIN
                </Button>
                <Button width={'max-content'} backgroundImage={'-webkit-linear-gradient(169deg,#e40015,#750075)'} padding={'1.538rem 5.188rem'} border={'.125rem solid #f50'} borderRadius={'1.563rem'} color={'snow'} onClick={()=> history.push('/auth/sign-up?ref=admin')}>
                    JOIN US
                </Button>
                </Stack>
              </Stack>

                
              {/* <Stack direction={"row"} spacing={6}>
              <span>
              <TwitterIcon/>
            </span>
            <span>
              
              <FacebookIcon/>
            </span>
            <span>
              
              <InstagramIcon/>
            </span>
            <span>
              
              <YoutubeIcon/>
            </span>
              </Stack> */}
            </Stack>
          </DrawerBody>
        </DrawerContent>
      </Drawer>

      {/* Drawer Area */}
    </Stack>
  );
};

export default MobileHeader;
