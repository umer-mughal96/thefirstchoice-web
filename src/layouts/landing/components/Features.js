import { HStack, VStack } from '@chakra-ui/react'
import React from 'react'
import DefaultHeading from './DefaultHeading'
import DefaultText from './DefaultText'
import FeatureCard from './FeatureCard'

const Features = () => {
  return (
    <VStack width={'100%'} py={16} alignItems={'center'} spacing={6}>
        <DefaultHeading headingName={'Our Features'} headingColor={'#F4F7FE'}/>
        <DefaultText textName={'Looking for a reliable and trustworthy investment team?'}/>

        <HStack width={'100%'} justifyContent={'center'} alignItems={'center'} pt={6} spacing={8}>
            <VStack spacing={8}>
                <FeatureCard />
                <FeatureCard changeBackground={'#4411ED'} changeBoxBg={'#1F294F'} changeIconColor={'#F4F7FE'}/>
            </VStack>
            <VStack spacing={8}>
                <FeatureCard changeBackground={'#4411ED'} changeBoxBg={'#1F294F'} changeIconColor={'#F4F7FE'}/>
                <FeatureCard/>
            </VStack>
            <VStack spacing={8}>
                <FeatureCard/>
                <FeatureCard changeBackground={'#4411ED'} changeBoxBg={'#1F294F'} changeIconColor={'#F4F7FE'}/>
            </VStack>
        </HStack>
    </VStack>
  )
}

export default Features