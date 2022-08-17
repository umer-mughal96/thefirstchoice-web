import { Flex, FormControl, FormLabel, HStack, Input, VStack } from '@chakra-ui/react'
import React from 'react'

const InfoTab = () => {

    const [gender, setGender] = ('');
    const arr = ['femail', 'mail', 'ther'];

    const handleClick = (event, key, setGender) => {
        setGender(event.target);
        console.log(event.target);
        console.log('key index: ', key);
    };


    return (
        <HStack>
            <Flex p={'6'} borderRadius={'10px'} flexWrap={'wrap'} justifyContent={'space-between'} flex={'1'} bgColor={'#222127'} borderColor={'#2D2C34'} borderWidth={'2px'}>
                <FormControl w={'47%'}>
                    <FormLabel>First Name</FormLabel>
                    <Input type='text' placeholder='Enter first name' _placeholder={{ color: 'white', }} fontSize={'14px'} bgColor={'#2D2C32'} borderColor={'#2D2C32'} borderRadius={'full'} />
                </FormControl>
                <FormControl w={'47%'}>
                    <FormLabel>Last Name</FormLabel>
                    <Input type='text' placeholder='Enter last name' _placeholder={{ color: 'white', }} fontSize={'14px'} bgColor={'#2D2C32'} borderColor={'#2D2C32'} borderRadius={'full'} />
                </FormControl>
                <FormControl w={'47%'} mt={'6'}>
                    <FormLabel>Known as</FormLabel>
                    <Input type='text' placeholder='Known as' _placeholder={{ color: 'white', }} fontSize={'14px'} bgColor={'#2D2C32'} borderColor={'#2D2C32'} borderRadius={'full'} />
                </FormControl>
                <FormControl w={'47%'} mt={'6'}>
                    <FormLabel>Gender</FormLabel>
                    {/* <Input type='text' placeholder='Enter first name' _placeholder={{ color: 'white', }} fontSize={'14px'} bgColor={'#2D2C32'} borderColor={'#2D2C32'} borderRadius={'full'} /> */}
                    {arr.map((element, key) => (
                        <div onClick={event => handleClick(event, key)} key={key}>
                            {element}
                            <hr />
                        </div>
                    ))}
                    {gender}
                </FormControl>
            </Flex>
            <VStack flex={'1'}>

            </VStack>
        </HStack>
    )
}

export default InfoTab