import { Circle, Heading, HStack, Image, Stack, Text, VStack } from '@chakra-ui/react'
import React from 'react'
import InvestBg from '../../../assets/img/landing/invest-bg.jpg'
import SignUp from '../../../assets/img/landing/sign-up.svg'
import Deposit from '../../../assets/img/landing/deposit.svg'
import Withdraw from '../../../assets/img/landing/withdraw.svg'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faRightLong } from '@fortawesome/free-solid-svg-icons'


const HowToInvest = () => {
  return (
    <Stack direction={'column'} bgImage={InvestBg} width={'100%'} backgroundSize={'cover'} height={'673px'} spacing={20} p={20}>
        <Stack direction={'column'} width={'100%'} alignItems={'center'}>
        <Heading fontSize={'1.5rem'} color={'#1B254B'}>How You Can Invest Your</Heading>
        <Heading fontSize={'3.125rem'} fontWeight={'700'} color={'#422AFB'}>MONEY MORE SMARTLY</Heading>
        <Text color={'#a0aec0'} fontSize={'1.125rem'}>It’s a simple way to start invest.You don’t need a deep wallet to start behoof.<br/> Pick an amount you can afford, and build your behoof over time.</Text>
        </Stack>

        <Stack direction={'row'} width={'100%'} >
            <VStack width={'33.33%'} spacing={6} pt={24}>
                <HStack>
                    <Circle size={'130px'} bg={'white'} boxShadow={'0 0.313rem 0.625rem 0 rgb(150 148 148 / 50%)'}>
                        <Image src={SignUp}/>
                    </Circle>
                </HStack>
                <HStack spacing={4}>
                    <Text fontSize={'.875rem'} fontWeight={'300'} color={'#A0AECC'}>FIRST STEP</Text>
                    <FontAwesomeIcon width={'20px'} color={'#2c2848'} icon={faRightLong}/>
                </HStack>
                <Heading color={'#422AFB'} fontSize={'1.25rem'} fontWeight={'600'}>SIGN UP</Heading>
            </VStack>

            <VStack width={'33.33%'} spacing={6} pt={10}>
                <HStack>
                    <Circle size={'130px'} bg={'white'} boxShadow={'0 0.313rem 0.625rem 0 rgb(150 148 148 / 50%)'}>
                        <Image src={Deposit}/>
                    </Circle>
                </HStack>
                <HStack spacing={4}>
                    <Text fontSize={'.875rem'} fontWeight={'300'} color={'#A0AECC'}>FIRST STEP</Text>
                    <FontAwesomeIcon width={'20px'} color={'#2c2848'} icon={faRightLong}/>
                </HStack>
                <Heading color={'#422AFB'} fontSize={'1.25rem'} fontWeight={'600'}>SIGN UP</Heading>
            </VStack>

            <VStack width={'33.33%'} spacing={6} pt={32}>
                <HStack>
                    <Circle size={'130px'} bg={'white'} boxShadow={'0 0.313rem 0.625rem 0 rgb(150 148 148 / 50%)'}>
                        <Image src={Withdraw}/>
                    </Circle>
                </HStack>
                <HStack spacing={4}>
                    <Text fontSize={'.875rem'} fontWeight={'300'} color={'#A0AECC'}>FIRST STEP</Text>
                    <FontAwesomeIcon width={'20px'} color={'#2c2848'} icon={faRightLong}/>
                </HStack>
                <Heading color={'#422AFB'} fontSize={'1.25rem'} fontWeight={'600'}>SIGN UP</Heading>
            </VStack>
        </Stack>
    </Stack>
  )
}

export default HowToInvest