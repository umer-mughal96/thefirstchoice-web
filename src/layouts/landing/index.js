import { Button, Heading, Image, Stack,Text, VStack } from "@chakra-ui/react";
import React from "react";
import AboutUs from "./components/AboutUs";
import Features from "./components/Features";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";


const Index = () => {
  
  return (
    <Stack width={'100%'} backgroundColor={'transparent !important'}>
      <VStack px={{ lg: 14, xl: 24, "2xl": "30em" }} background={'transparent linear-gradient(180deg, #11047A 0%, #09023D 100%) 0% 0% no-repeat padding-box'} width={'100%'}>
      
      <Header/>

      <HeroSection/>

      <Features/>

      <AboutUs/>
      </VStack>
    </Stack>
  );
};

export default Index;
