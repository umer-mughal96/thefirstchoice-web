import { Input, Stack, useColorModeValue } from "@chakra-ui/react";
import React, { useState, useMemo } from "react";
import Select from "react-select";
import countryList from "react-select-country-list";

const CountryList = ({ handler }) => {
  const [value, setValue] = useState("");
  const options = useMemo(() => countryList().getData(), []);


  const textColorPrimary = useColorModeValue("#0B1437", "#ffffff");
  const borderColorPrimary = useColorModeValue('#e0e5f2',"rgb(135 140 189 / 30%)")
  const bg = useColorModeValue("white", "#0B1437");
  const changeHandler = (value) => {
    setValue(value);
    handler(value);
  };


  const customStyles = {
    control: (base, state) => ({
      ...base,
      background: 'transparent',
      borderRadius: '16px',
      padding: '4px',
      marginBottom: '20px',
      color: 'white',
      // colors: textColorPrimary,
      // match with the menu
      // borderRadius: state.isFocused ? "3px 3px 0 0" : 3,
      // Overwrittes the different states of border
      borderColor: borderColorPrimary,
      // Removes weird border around container
      boxShadow: state.isFocused ? null : null,
      "&:hover": {
        // Overwrittes the different states of border
        // borderColor: state.isFocused ? "red" : "blue"
      },
      "&:active": {
        color: textColorPrimary
      },
      ".css-qc6sy-singleValue":{
        color: textColorPrimary
      },
      '.css-14el2xx-placeholder':{
        color: '#A3AED0' 
      }
    }),
    
    menu: base => ({
      ...base,
      // override border radius to match the box
      borderRadius: 0,
      // kill the gap
      background: bg,
      marginTop: 0
    }),
    menuList: base => ({
      ...base,
      // kill the white space on first and last option
      color: textColorPrimary,
      
      padding: 0
    })
  };

  return (
    <Select
      options={options}
      value={value}
      onChange={changeHandler}
      styles={customStyles}
    />
  );
};

export default CountryList;
