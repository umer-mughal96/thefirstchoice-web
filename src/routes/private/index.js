import { Stack } from '@chakra-ui/react'
import React from 'react'
import { useSelector } from 'react-redux'
import { Redirect } from 'react-router-dom'

const PrivateRoute = ({children}) => {
    const { user } = useSelector(state => state.Auth)
  return (
    user?.role == 'user' ?( 
    <Stack>
    {children}
    </Stack>
    )
    
     : (<Redirect from='/admin' to={'/auth'}/>
     ))
}

export default PrivateRoute