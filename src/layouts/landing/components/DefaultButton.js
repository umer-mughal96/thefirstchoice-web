import { Button, Stack } from '@chakra-ui/react'
import React from 'react'
import { useHistory } from 'react-router-dom'

const DefaultButton = (props) => {

  const history = useHistory()
  const ClickHandler = () =>{

    if(props.name == 'JOIN US'){
      history.push('/auth/sign-up')
    }else if(props.name == 'Login'){
      history.push('/auth/sign-in')
    }
  }
  return (
    <Stack>
        <Button bgColor={'#422afb'} color={'white'} rounded={'20px'} padding={'1.4rem 2.4rem'} border={'0.125rem solid #4318FF'} onClick={ClickHandler}>{props.name}</Button>
    </Stack>
  )
}

export default DefaultButton