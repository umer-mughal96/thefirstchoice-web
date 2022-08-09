// Chakra imports
import { SimpleGrid, Text, useColorModeValue } from "@chakra-ui/react";
// Custom components
import Card from "components/card/Card.js";
import React from "react";
import Information from "views/admin/profile/components/Information";

// Assets
export default function GeneralInformation(props) {
  const { ...rest } = props;
  
  // Chakra Color Mode
  const textColorPrimary = useColorModeValue("secondaryGray.900", "white");
  const textColorSecondary = "gray.400";
  const cardShadow = useColorModeValue(
    "0px 18px 40px rgba(112, 144, 176, 0.12)",
    "unset"
  );

  const memberships = [
    {
        membershipId : 1,
        title : 'Basic New',
        dailyIncome : 0.30,
        packageAmount : 30,
        currency : '$',
        unlockLevels : 1
    },
    {
        membershipId : 2,
        title : 'Silver New',
        dailyIncome : 0.70,
        packageAmount : 70,
        currency : '$',
        unlockLevels : 2
    },
    {
        membershipId : 3,
        title : 'Platinum New',
        dailyIncome : 1,
        packageAmount : 100,
        currency : '$',
        unlockLevels : 3
    },
    {
        membershipId : 4,
        title : 'Ultra New',
        dailyIncome : 2.50,
        packageAmount : 250,
        currency : '$',
        unlockLevels : 4
    },
    {
        membershipId : 5,
        title : 'Pro New',
        dailyIncome : 5,
        packageAmount : 500,
        currency : '$',
        unlockLevels : 5
    },
    {
        membershipId : 6,
        title : 'Premium New',
        dailyIncome : 10,
        packageAmount : 1000,
        currency : '$',
        unlockLevels : 6
    },
]
  return (
    <Card mb={{ base: "0px", "2xl": "20px" }} {...rest}>
      <Text
        color={textColorPrimary}
        fontWeight="bold"
        fontSize="2xl"
        mt="10px"
        mb="4px"
        textAlign={"center"}
      >
        MemberShip Plans
      </Text>
      {/* <Text color={textColorSecondary} fontSize='md' me='26px' mb='40px'>
        As we live, our hearts turn colder. Cause pain is what we go through as
        we become older. We get insulted by others, lose trust for those others.
        We get back stabbed by friends. It becomes harder for us to give others
        a hand. We get our heart broken by people we love, even that we give
        them all...
      </Text> */}
      <SimpleGrid columns="3" gap="20px" pt={20}>
        {memberships.map((obj, index) => {
          return (
          <Information
            key={index}
            boxShadow={cardShadow}
            packages={obj}
          />
          )
        })}
      </SimpleGrid>
    </Card>
  );
}
