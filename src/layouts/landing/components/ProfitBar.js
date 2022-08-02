import { Heading, Input, Stack, Text } from '@chakra-ui/react'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import React from 'react'
import { faHandHoldingDollar, faSackDollar } from '@fortawesome/free-solid-svg-icons'

const ProfitBar = () => {
  return (
    <Stack direction={'row'} alignItems={'center'} backgroundColor={'#313a87'} height={'151px'} px={40} py={10} marginTop={'0px !important'}>
        
        <Stack width={'50%'} direction={'row'} alignItems={'center'} justifyContent={'space-between'}>
        <FontAwesomeIcon size='2xl' icon={faSackDollar} color="#422AFB"/>
        

        <Stack direction={'column'}>
          <Text color={'white'}>ENTER INVESTMENT AMOUNT</Text>
          <Input placeholder='$500' border={'0.063rem solid #1B254B !important'} width={'445px'} height={'60px'}/>
        </Stack>
        </Stack>

        <Stack direction={'row'} justifyContent={'space-evenly'} width={'50%'}>
          <Stack direction={'column'} alignItems={'center'}>
          <Heading fontSize={'2.5rem'} color={'#422AFB'}>2</Heading>
          <Text color={'white'}>Daily Profit</Text>
          </Stack>

          <Stack direction={'column'} alignItems={'center'}>
          <Heading fontSize={'2.5rem'} color={'#422AFB'}>2</Heading>
          <Text color={'white'}>Daily Profit</Text>
          </Stack>

          <Stack direction={'column'} alignItems={'center'}>
          <Heading fontSize={'2.5rem'} color={'#422AFB'}>2</Heading>
          <Text color={'white'}>Daily Profit</Text>
          </Stack>
        </Stack>
    </Stack>
  )
}

export default ProfitBar