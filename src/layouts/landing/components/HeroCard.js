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


      {/* <Box p='6'>
        <Box display='flex' alignItems='baseline'>
          <Badge borderRadius='full' px='2' colorScheme='teal'>
            New
          </Badge>
          <Box
            color='gray.500'
            fontWeight='semibold'
            letterSpacing='wide'
            fontSize='xs'
            textTransform='uppercase'
            ml='2'
          >
            {property.beds} beds &bull; {property.baths} baths
          </Box>
        </Box>

        <Box
          mt='1'
          fontWeight='semibold'
          as='h4'
          lineHeight='tight'
          noOfLines={1}
        >
          {property.title}
        </Box>

        <Box>
          {property.formattedPrice}
          <Box as='span' color='gray.600' fontSize='sm'>
            / wk
          </Box>
        </Box>

        <Box display='flex' mt='2' alignItems='center'>
          {Array(5)
            .fill('')
            .map((_, i) => (
              <StarIcon
                key={i}
                color={i < property.rating ? 'teal.500' : 'gray.300'}
              />
            ))}
          <Box as='span' ml='2' color='gray.600' fontSize='sm'>
            {property.reviewCount} reviews
          </Box>
        </Box>
      </Box> */}
    </Stack>
  )
}

export default HeroCard