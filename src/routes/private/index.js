import { Stack } from '@chakra-ui/react'
import React from 'react'
import { useSelector } from 'react-redux'
import { Redirect, Route } from 'react-router-dom'

const PrivateRoute = ({children, ...rest}) => {
    const { user } = useSelector(state => state.Auth)
  return (

    // <Route {...rest}
    // render={({ location }) => {
    //   return user?.role == 'user' ? (
    //     children
    //   ) : (
    //     <Redirect
    //       to={{
    //         pathname: "/auth",
    //         state: { from: location },
    //       }}/>
    //       );
    //   }}
    //   />

    user?.success == true ?( 
    <Stack>
    {children}
    </Stack>
    )
    
     : (<Redirect from='/admin' to={'/auth'}/>
     )
     )
}

export default PrivateRoute