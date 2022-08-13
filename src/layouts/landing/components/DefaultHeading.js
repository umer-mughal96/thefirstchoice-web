import { Heading } from '@chakra-ui/react'
import React from 'react'

const DefaultHeading = ({headingName, headingColor, headingFont}) => {
  return (
    <Heading
    fontSize={headingFont ? headingFont : '59px'}
    fontWeight={'medium'}
    color={headingColor}
    >
        {headingName}
    </Heading>
  )
}

export default DefaultHeading