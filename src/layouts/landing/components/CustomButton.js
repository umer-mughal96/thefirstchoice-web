import { Button } from "@chakra-ui/react";
import React from "react";
import { useHistory } from "react-router-dom";

const CustomButton = ({name}) => {

  const history = useHistory()
  const clickHandler = (btnNanme) =>{
    if(btnNanme == 'Login'){
      history.push('/auth/sign-in')
    }else if(btnNanme == 'Register'){
      history.push('/auth/sign-up?ref=admin')
    }
  }
  return (
    <Button
      fontSize="sm"
      variant="brand"
      fontWeight="500"
      w="142px"
      h="48px"
      color={'#F4F7FE'}
      bg={'#4411ED'}
      boxShadow={'10px 10px 15px #00000029'}
      borderRadius={'14px'}
      onClick={()=> clickHandler(name)}
    >
        {name}
    </Button>
  );
};

export default CustomButton;
