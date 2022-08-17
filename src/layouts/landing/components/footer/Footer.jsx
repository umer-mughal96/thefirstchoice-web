import { ArrowForwardIcon, CheckIcon } from '@chakra-ui/icons'
import { Button, Stack } from '@chakra-ui/react'
import React from 'react'

const Footer = () => {
  return (
    <Stack direction='row' spacing={4} px={'20'}>
      <Button leftIcon={<CheckIcon />} color={'#FF0083'} borderColor={'#FF0083'} variant='outline'>
        Email
      </Button>
      <Button rightIcon={<ArrowForwardIcon />} colorScheme='teal' variant='solid' bgColor={'#FF0083'} borderColor={'#FF0083'}>
        Call us
      </Button>
    </Stack>
  )
}

export default Footer