import { Box, HStack, Image, Stack } from '@chakra-ui/react'
import { faArrowTrendUp } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import DefaultHeading from './DefaultHeading'
import DefaultText from './DefaultText'

const FeatureCard = ({changeBackground, cardIcon, changeBoxBg, changeIconColor}) => {

    const property = {

        title: 'Modern home in city center in the heart of historic Los Angeles',
        
      }
  return (
    <Stack maxW='275px' height={'332px'} borderRadius='14px' spacing={4} bg={changeBackground ? changeBackground : '#111C44'} overflow='hidden' padding={6} boxShadow={'10px 10px 15px #00000029'}>
      <HStack width={'100%'} justifyContent={'center'}>
      <Box w={'max-content'} borderRadius={'50%'} mb={'20px'} bg={changeBoxBg ? changeBoxBg : '#F4F7FE'} p={10}>
        <FontAwesomeIcon size='2xl' icon={faArrowTrendUp} color={changeIconColor ? changeIconColor : '#4411ED'}/>
      </Box>
      </HStack>

      <DefaultHeading headingName={'EXPERT TRADERS'} headingFont={'19px'} headingColor={'#F4F7FE'}/>
      <DefaultText textName={'There are a number of professional traders who are dedicated to helping investors make money.'} textColor={'#A2AFCF'} textSize={'14px'}/>


     
    </Stack>
  )
}

export default FeatureCard