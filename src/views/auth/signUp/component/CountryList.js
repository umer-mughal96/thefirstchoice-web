import { Input, Stack } from '@chakra-ui/react'
import React, { useState, useMemo } from 'react'
import Select from 'react-select'
import countryList from 'react-select-country-list'

const CountryList = ({handler}) => {
    const [value, setValue] = useState('')
    const options = useMemo(() => countryList().getData(), [])
  
    const changeHandler = value => {
      setValue(value)
      handler(value)
    }


  
    return (
      
     
     <Select options={options} value={value} onChange={changeHandler} borderRadius='16px' bg='red' />
     
    
     )
}

export default CountryList