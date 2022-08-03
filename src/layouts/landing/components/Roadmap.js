import { Heading, ListItem, Stack, Text, UnorderedList } from "@chakra-ui/react";
import React from "react";
import TriangleArrow from "./TriangleArrow";

const Roadmap = () => {
  return (
    <Stack direction={"column"} width={"100%"} px={40} py={10}>
      <Heading fontSize={"2rem"} fontWeight={"700"} color={"#422AFB"}>
        METAVEST READMAP OF SUCCESS
      </Heading>
      <Text color={"white"}>Success start with proper plan</Text>

      <Stack direction={'row'} width={'100%'} py={16} >
        <Stack direction={'column'} width={'20%'}>
            <TriangleArrow/>
            <UnorderedList color={'white'} p={4}>
                <ListItem>ROI in Investment</ListItem>
                <ListItem>Referral Program</ListItem>
            </UnorderedList>
        </Stack>
        <Stack direction={'column'} width={'20%'}>
            <TriangleArrow/>
            <UnorderedList color={'white'} p={4}>
                <ListItem>Launch MV3T Token</ListItem>
                <ListItem>Member get 1 MV3T against $1 of income</ListItem>
            </UnorderedList>
        </Stack>
        <Stack direction={'column'} width={'20%'}>
            <TriangleArrow/>
            <UnorderedList color={'white'} p={4}>
                <ListItem>List MV3T In Multiple exchanges</ListItem>
                <ListItem>Buy ,Sell and Trade MV3T in digital exchanges</ListItem>
            </UnorderedList>
        </Stack>
        <Stack direction={'column'} width={'20%'}>
            <TriangleArrow/>
            <UnorderedList color={'white'} p={4}>
                <ListItem>Launch MV3T ecosystem</ListItem>
                <ListItem>Ecommerce Platform</ListItem>
                <ListItem>NFT Marketplace</ListItem>
            </UnorderedList>
        </Stack>
        <Stack direction={'column'} width={'20%'}>
            <TriangleArrow/>
            <UnorderedList color={'white'} p={4}>
                <ListItem>Gaming</ListItem>
                <ListItem>Ecommerce Platform</ListItem>
            </UnorderedList>
        </Stack>
      </Stack>

    </Stack>
  );
};

export default Roadmap;
