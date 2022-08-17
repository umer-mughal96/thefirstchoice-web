import { Image } from '@chakra-ui/react'
import React from 'react'

const MenuImg = () => {
    return (
        <Image
            boxSize='30px'
            objectFit='cover'
            src='https://bit.ly/dan-abramov'
            alt='Dan Abramov'
        />
    )
}

export default MenuImg