import { Heading, HStack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import DefaultButton from './DefaultButton'
import DefaultHeading from './DefaultHeading'
import DefaultText from './DefaultText'
import HeroCard from './HeroCard'
import Hero1 from '../../../assets/img/landing/hero1.png'
import Hero2 from '../../../assets/img/landing/hero2.png'
import Hero3 from '../../../assets/img/landing/hero3.png'
import Hero4 from '../../../assets/img/landing/hero4.png'
import CustomButton from './CustomButton'


const HeroSection = () => {
  return (
    <HStack width={'100%'} py={16} justifyContent={'flex-start'}>
        <VStack width={'50%'} spacing={6} alignItems={'flex-start'}>
            <VStack width={'100%'} spacing={1} alignItems={'flex-start'}>
            <DefaultHeading headingName={'Take Your'} headingColor={'#F4F7FE'}/>
            <DefaultHeading headingName={'Invest Strategy'} headingColor={'#4411ED'}/>
            <DefaultHeading headingName={'to The Next Level'} headingColor={'#F4F7FE'}/>
            </VStack>
            <DefaultText textName={'A profitable Platform for High-Margin Development'} textMarginTop={'12px'}/>
            <CustomButton name={'Contact Us'}/>
        </VStack>

        <VStack width={'50%'} spacing={8} alignItems={'center'} justifyContent={'center'}>
           <HStack spacing={8}>
                <HeroCard imageUrl={Hero1}/>
                <HeroCard imageUrl={Hero2} changeBackground={'#4411ED'}/>
            </HStack> 
            <HStack spacing={8}>
                <HeroCard imageUrl={Hero3} changeBackground={'#4411ED'}/>
                <HeroCard imageUrl={Hero4}/>
            </HStack> 
        </VStack>
    </HStack>
  )
}

export default HeroSection