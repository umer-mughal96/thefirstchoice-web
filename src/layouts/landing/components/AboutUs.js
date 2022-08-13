import { Box, HStack, Stack, VStack } from '@chakra-ui/react'
import React from 'react'
import DefaultHeading from './DefaultHeading'
import DefaultText from './DefaultText'

const AboutUs = () => {
  return (
    <HStack width={'100%'} py={16}>
        <VStack width={'50%'} alignItems={'flex-start'} spacing={6}>
            <VStack width={'100%'} alignItems={'flex-start'} pb={4}>
            <HStack width={'100%'} >
            <DefaultHeading headingName={'A FEW'}/>
            {" "}
            <DefaultHeading headingColor={'#4411ED'} headingName={'WORDS'}/>
            </HStack>
            <DefaultHeading headingName={'ABOUT US'}/>
            </VStack>


            <DefaultText textColor={'#A2AFCF'} textName={`There are a number of professional traders who are dedicated to helping investors make money. They use sophisticated algorithms and strategies to identify undervalued assets and sell them at the right time, guaranteeing you daily profits.`}/>
            <DefaultText textColor={'#A2AFCF'} textName={`Though this type of service is not available to everyone, it is definitely worth looking into if you're interested in making money from your investments. By using the services of an expert trader, you'll be able to avoid most of the risks that come with investing on your own. Plus, their experience and knowledge will help ensure that your investment goes as planned.`}/>
        </VStack>

        <Box>

        </Box>
    </HStack>
  )
}

export default AboutUs