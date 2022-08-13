import { Heading } from '@chakra-ui/react'
import React from 'react'

const DefaultHeading = ({headingName, headingColor, headingFont}) => {
  return (
    <Heading
    fontSize={headingFont ? headingFont : '59px'}
    fontWeight={'medium'}
    color={headingColor ? headingColor : '#F4F7FE'}
    >
        {headingName}
    </Heading>
  )
}

export default DefaultHeading