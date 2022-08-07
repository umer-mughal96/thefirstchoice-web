import React, { FC, ChangeEvent, useEffect, useState } from "react";
import {
  Grid,
  Center,
  Select,
  Text,
  Button,
  Stack,
  Divider,
} from "@chakra-ui/react";
import {
  Pagination,
  usePagination,
  PaginationPage,
  PaginationNext,
  PaginationPrevious,
  PaginationPageGroup,
  PaginationContainer,
  PaginationSeparator,
} from "@ajna/pagination";
import axios from "axios";

const fetchPokemons = async (pageSize, offset) => {
  const res = axios.get(
    `https://pokeapi.co/api/v2/pokemon?limit=${pageSize}&offset=${offset}`
  );
  res.json();
  console.log("zzzzzz", res);
};

const ChakraPagination = () => {
  // states
  const [pokemonsTotal, setPokemonsTotal] = useState();
  const [pokemons, setPokemons] = useState([]);

  // constants
  const outerLimit = 2;
  const innerLimit = 2;

  // pagination hook
  const {
    pages,
    pagesCount,
    offset,
    currentPage,
    setCurrentPage,
    setIsDisabled,
    isDisabled,
    pageSize,
    setPageSize,
  } = usePagination({
    total: pokemonsTotal,
    limits: {
      outer: outerLimit,
      inner: innerLimit,
    },
    initialState: {
      pageSize: 5,
      isDisabled: false,
      currentPage: 1,
    },
  });

  // effects
  useEffect(() => {
    fetchPokemons(pageSize, offset)
      .then((pokemons) => {
        setPokemonsTotal(pokemons.count);
        setPokemons(pokemons.results);
      })
      .catch((error) => console.error("App =>", error));
  }, [currentPage, pageSize, offset]);

  // handlers
  const handlePageChange = (nextPage) => {
    // -> request new data using the page number
    setCurrentPage(nextPage);
    console.log("request new data with ->", nextPage);
  };

  return (
    <Stack width={"100%"} direction={"row"} justifyContent={"space-between"} alignItems={'center'} px={6}>
      <Stack direction={"row"}>
        <Text>Showing 0 to 0 of 0 entries</Text>
      </Stack>

      <Stack>
        <Pagination
          pagesCount={pagesCount}
          currentPage={currentPage}
          isDisabled={isDisabled}
          onPageChange={handlePageChange}
        >
          <PaginationContainer
            align="center"
            justify="space-between"
            p={4}
            w="full"
          >
            <PaginationPrevious
              _hover={{
                bg: "",
              }}
              bgColor="#11047A"
              onClick={() => console.warn("I'm clicking the previous")}
              borderRadius={0}
              borderLeftRadius={"10px"}
              opacity={"1 !important"}
            >
              <Text color={"white"}>{`<`}</Text>
            </PaginationPrevious>
            <Divider orientation="vertical" height={"full"} />
            {/* <PaginationPageGroup
            isInline
            align="center"
            separator={
              <PaginationSeparator
                isDisabled
                onClick={() => console.warn("I'm clicking the separator")}
                bg="blue.300"
                fontSize="sm"
                w={7}
                jumpSize={11}
              />
            }
          > */}
            {/* {pages.map((page, index)=> (
              <PaginationPage
                w={7}
                bg="red.300"
                key={`pagination_page_${page}`}
                page={page}
                onClick={() => console.warn("Im clicking the page")}
                fontSize="sm"
                _hover={{
                  bg: "green.300",
                }}
                _current={{
                  bg: "green.300",
                  fontSize: "sm",
                  w: 7,
                }}
              />
            ))} */}
            {/* </PaginationPageGroup> */}
            <PaginationNext
              _hover={{
                bg: "yellow.400",
              }}
              bg="#11047A"
              onClick={() => console.warn("I'm clicking the next")}
              borderRadius={0}
              borderRightRadius={"10px"}
              opacity={"1 !important"}
            >
              <Text color={"white"}>{`>`}</Text>
            </PaginationNext>
          </PaginationContainer>
        </Pagination>
      </Stack>
    </Stack>
  );
};

export default ChakraPagination;
