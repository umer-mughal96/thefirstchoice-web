import { Text } from "@chakra-ui/react";
import React from "react";

const DefaultText = ({ textName, textColor, textSize ,textMarginTop}) => {
  const clickHandler = () => {};
  return (
    <Text
      fontSize={textSize ? textSize : "16px"}
      color={textColor ? textColor : "#F4F7FE"}
      fontWeight={"500"}
      _hover={{ color: "#3B82F6" }}
      _active={{ color: "#6B7280" }}
      p={0}
      outline={"none"}
      onClick={clickHandler("french")}
    >
      {textName}
    </Text>
  );
};

export default DefaultText;
