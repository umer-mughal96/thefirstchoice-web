import { Button, Stack } from '@chakra-ui/react'
import React from 'react'

const DefaultButton = (props) => {
  return (
    <Stack>
        <Button bgColor={'#422afb'} color={'white'} rounded={'20px'} padding={'1.4rem 2.4rem'} border={'0.125rem solid #4318FF'}>{props.name}</Button>
    </Stack>
  )
}

export default DefaultButton