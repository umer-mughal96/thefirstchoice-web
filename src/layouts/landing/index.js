import { Button, Heading, Image, Stack,Text } from "@chakra-ui/react";
import React from "react";
import Logo from '../../assets/img/landing/logo.png'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFileInvoiceDollar } from "@fortawesome/free-solid-svg-icons";
import VerticalDivider from "./components/VerticalDivider";
import HeroBg from '../../assets/img/landing/herobg.png'
import ProfitBar from "./components/ProfitBar";
import DefaultButton from "./components/DefaultButton";
import AboutUs from '../about/index.js'
import RoadMapBg from '../../assets/img/landing/roadmap-bg.gif'
import MaturityAccount from "./components/MaturityAccount";
import Roadmap from "./components/Roadmap";
import HowToInvest from "./components/HowToInvest";
import { NavLink, Redirect, useHistory } from "react-router-dom";
import ParticlesDefault from "./components/Particles";


const Index = () => {
  
  return (
    <Stack>
        
        {/* <Stack>

            <ParticlesDefault/>
        </Stack> */}
        <Stack width={'100%'} bgImage={HeroBg} backgroundRepeat={'no-repeat'} backgroundSize={'cover'} px={40} >
            <Stack textAlign={'center'} py={'10px'}>
              <Heading fontSize={'1.5rem'} fontWeight={'bold'} color={'#1B254B'}>FirstChoice - Growth that give you the Confidence</Heading>
            </Stack>
            </Stack>

            <Stack width={'100%'} marginTop={'0px !important'} minHeight={"800px"} bgImage={HeroBg} backgroundRepeat={'no-repeat'} backgroundSize={'cover'} px={40} >
            <Stack direction={'row'} width={'100%'} justifyContent={'space-between'}>
                <Stack height={'70px'} justifyContent={'center'}>
                  <Heading fontSize={'1.8rem'} fontWeight={'bold'} color={'#1B254B'}>The FirstChoice</Heading>
                </Stack>
                <Stack direction={'row'} spacing={10} alignItems={'center'}>
                    <Heading fontSize={'1rem'} fontWeight={'600'} color={'#1B254B'}>Home</Heading>
                    <Heading fontSize={'1rem'} fontWeight={'600'} color={'#1B254B'}>About</Heading>
                    <Heading fontSize={'1rem'} fontWeight={'600'} color={'#1B254B'}>Contact</Heading>
                    <Heading fontSize={'1rem'} fontWeight={'600'} color={'#1B254B'}>Affiliates</Heading>
                    <DefaultButton name='Login'/>
                    <DefaultButton name='JOIN US'/>
                </Stack>
            </Stack>


            <Stack direction={'column'} alignItems={'center'} spacing={6}>
            <Stack width={'100%'} direction={'column'} textAlign={'center'}  spacing={4}>
                <Heading color={'#1B254B'} fontWeight={'lighter'} fontSize={'5.62rem'}>TAKE YOUR</Heading>
                <Heading color={'#422AFB'} fontWeight={'700'} fontSize={'5.62rem'}>INVEST STRATEGY</Heading>
                <Heading color={'#1B254B'} fontWeight={'500'} fontSize={'5.62rem'}>TO THE NEXT LEVEL</Heading>
            </Stack>

              <Text fontSize={'1.75rem'} color={'#1B254B'}>A Profitable platform for high-margin investment</Text>
              
              <DefaultButton name='GET STARTED NOW!'/>
            </Stack>

            <Stack direction={'row'} width={'100%'} py={'40px'} justifyContent={'space-between'}>
                <Stack direction={'column'} alignItems={'center'}>
                  <span style={{ width: '10rem', display: 'flex', justifyContent: 'center'}}>
                  <FontAwesomeIcon size="2xl" color="#422AFB" icon={faFileInvoiceDollar}/>
                  </span>
                  <Heading fontSize={'2.5rem'} fontWeight={'700'} color={'#1B254B'}>441900</Heading>
                  <Text fontSize={'1.125rem'} fontWeight={'500'} color={'#422AFB'}>TOTAL $ DEPOSITS</Text>
                </Stack>

                <VerticalDivider/>

                <Stack direction={'column'} alignItems={'center'}>
                  <span style={{ width: '10rem', display: 'flex', justifyContent: 'center'}}>
                  <FontAwesomeIcon size="2xl" color="#422AFB" icon={faFileInvoiceDollar}/>
                  </span>
                  <Heading fontSize={'2.5rem'} fontWeight={'700'} color={'#1B254B'}>441900</Heading>
                  <Text fontSize={'1.125rem'} fontWeight={'500'} color={'#422AFB'}>TOTAL $ DEPOSITS</Text>
                </Stack>

                <VerticalDivider/>

                <Stack direction={'column'} alignItems={'center'}>
                  <span style={{ width: '10rem', display: 'flex', justifyContent: 'center'}}>
                  <FontAwesomeIcon size="2xl" color="#422AFB" icon={faFileInvoiceDollar}/>
                  </span>
                  <Heading fontSize={'2.5rem'} fontWeight={'700'} color={'#1B254B'}>441900</Heading>
                  <Text fontSize={'1.125rem'} fontWeight={'500'} color={'#422AFB'}>TOTAL $ DEPOSITS</Text>
                </Stack>

                <VerticalDivider/>

                <Stack direction={'column'} alignItems={'center'}>
                  <span style={{ width: '10rem', display: 'flex', justifyContent: 'center'}}>
                  <FontAwesomeIcon size="2xl" color="#422AFB" icon={faFileInvoiceDollar}/>
                  </span>
                  <Heading fontSize={'2.5rem'} fontWeight={'700'} color={'#1B254B'}>441900</Heading>
                  <Text fontSize={'1.125rem'} fontWeight={'500'} color={'#422AFB'}>TOTAL $ DEPOSITS</Text>
                </Stack>

            </Stack>

            
        </Stack>
        
        <ProfitBar/>
        <AboutUs/>
        <Stack bgImage={RoadMapBg} height={'1000'} backgroundRepeat={'no-repeat'} backgroundSize={'cover'} marginTop={'0px !important'} width={'100%'}>
          <MaturityAccount/>
          <Roadmap/>
      </Stack>
      <HowToInvest/>
        
        </Stack>
  );
};

export default Index;
