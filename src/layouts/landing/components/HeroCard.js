import { StarIcon } from '@chakra-ui/icons'
import { Badge, Box, Image, Stack } from '@chakra-ui/react'
import Card from 'components/card/Card'
import React from 'react'
import MasterCard from '../../../components/card/Mastercard'
import DefaultHeading from './DefaultHeading'
import DefaultText from './DefaultText'


const HeroCard = ({changeBackground, imageUrl}) => {
  const property = {
    imageUrl: imageUrl,
    imageAlt: 'Rear view of modern home with pool',
    title: 'Modern home in city center in the heart of historic Los Angeles',
    amount: '10'
  }

  return (
    <Stack maxW='178px' borderRadius='14px' bg={changeBackground ? changeBackground : '#111C44'} overflow='hidden' padding={4} boxShadow={'10px 10px 15px #00000029'}>
      <Box w={'full'} borderRadius={'14px'} mb={'20px'}>
      <Image src={property.imageUrl} alt={property.imageAlt} borderRadius={'14px'}/>
      </Box>

      <DefaultHeading headingName={'49,000,00'} headingFont={'16px'} headingColor={'#F4F7FE'}/>
      <DefaultText textName={'Total Deposit'} textColor={'#A2AFCF'} textSize={'14px'}/>

    </Stack>
  )
}

export default HeroCard