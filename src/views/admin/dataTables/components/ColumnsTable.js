import {
  Flex,
  FormControl,
  FormLabel,
  HStack,
  Input,
  Select,
  Stack,
  Table,
  Tbody,
  Td,
  Text,
  Th,
  Thead,
  Tr,
  useColorModeValue,
} from "@chakra-ui/react";
import React, { useEffect, useMemo, useState } from "react";
import {
  useGlobalFilter,
  usePagination,
  useSortBy,
  useTable,
} from "react-table";

// Custom components
import Card from "components/card/Card";
import Menu from "components/menu/MainMenu";
import ChakraPagination from "views/admin/pagination";
export default function ColumnsTable(props) {
  const { columnsData, tableData, earningHistory } = props;
  const brandStars = useColorModeValue("brand.500", "brand.400");

  const columns = useMemo(() => columnsData, [columnsData]);
  const data = useMemo(() => tableData, [tableData]);
  console.log("🚀 ~ file: ColumnsTable.js ~ line 28 ~ ColumnsTable ~ data", columns)

  const tableInstance = useTable(
    {
      columns,
      data,
    },
    useGlobalFilter,
    useSortBy,
    usePagination
  );
  console.log("🚀 ~ file: ColumnsTable.js ~ line 39 ~ ColumnsTable ~ tableInstance", tableInstance)

  const {
    getTableProps,
    getTableBodyProps,
    headerGroups,
    page,
    prepareRow,
    initialState,
  } = tableInstance;
    console.log("🚀 ~ file: ColumnsTable.js ~ line 47 ~ ColumnsTable ~ page", page)
  initialState.pageSize = 5;

  const textColor = useColorModeValue("secondaryGray.900", "white");
  const borderColor = useColorModeValue("gray.200", "whiteAlpha.100");
  
  const [show, setShow] = useState(false)
  
  useEffect(()=>{

    setShow(earningHistory)
  },[])
  
  
  
  
  
  return (
    <Card
      direction='column'
      w='100%'
      px='0px'
      overflowX={{ sm: "scroll", lg: "hidden" }}>
      <Flex px='25px' justify='space-between' mb='20px' align='center'>
        <Text
          color={textColor}
          fontSize='22px'
          fontWeight='700'
          lineHeight='100%'>
          {earningHistory ? 'My Earning History' : 'My Previous Deposits' }
        </Text>
        <Menu />
      </Flex>

{show ?
      <Stack direction={'row'} justifyContent={'space-between'} pb={'0'} pt={'0'} px={'22px'} py={'10px'} borderTop={'1px solid #EBE9F1'} borderBottom={'1px solid #EBE9F1'}>
            <HStack>
              <Text>Show</Text>
              <Select placeHolder={'10'} width={'80px'}>
                <option value='1'>1</option>
              </Select>
              <Text>entries</Text>
            </HStack>
            <HStack>
              <FormControl display={'flex'} flexDirection={'row'} alignItems={'center'} justifyContent={'center'}>
              <FormLabel
              display='flex'
              mt={'8px'}
              fontSize='sm'
              fontWeight='500'
              color={textColor}>
              Search:
            </FormLabel>
            <Input
              isRequired={true}
              variant='auth'
              fontSize='sm'
              ms={{ base: "0px", md: "0px" }}
              type='username'
              name='username'
              fontWeight='500'
              size='md'
              // onChange={changeHandler}
            />
              </FormControl>
            </HStack>
        </Stack> : ''

}
      <Table {...getTableProps()} variant='simple' color='gray.500' mb='24px'>
        <Thead>
          {headerGroups.map((headerGroup, index) => (
            <Tr {...headerGroup.getHeaderGroupProps()} key={index}>
              {headerGroup.headers.map((column, index) => (
                <Th
                  {...column.getHeaderProps(column.getSortByToggleProps())}
                  pe='10px'
                  key={index}
                  borderColor={borderColor}>
                  <Flex
                    justify='space-between'
                    align='center'
                    fontSize={{ sm: "10px", lg: "12px" }}
                    color='gray.400'>
                    {column.render("Header")}
                  </Flex>
                </Th>
              ))}
            </Tr>
          ))}
        </Thead>

        

      
        <Tbody {...getTableBodyProps()}>
          {page.map((row, index) => {
            prepareRow(row);
            return (
              <Tr {...row.getRowProps()} key={index}>
                {row.cells.map((cell, index) => {
                  let data = "";
                  if (cell.column.Header === "SN") {
                    data = (
                      <Flex align='center'>
                        <Text color={textColor} fontSize='sm' fontWeight='700'>
                          {cell.value}
                        </Text>
                      </Flex>
                    );
                  } else if (cell.column.Header === "USERNAME") {
                    data = (
                      <Flex align='center'>
                        <Text
                          me='10px'
                          color={textColor}
                          fontSize='sm'
                          fontWeight='700'>
                          {cell.value}
                        </Text>
                      </Flex>
                    );
                  } else if (cell.column.Header === "DATE TIME") {
                    data = (
                      <Text color={textColor} fontSize='sm' fontWeight='700'>
                        {cell.value}
                      </Text>
                    );
                  } else if (cell.column.Header === "AMOUNT") {
                    data = (
                      <Text color={textColor} fontSize='sm' fontWeight='700'>
                        {cell.value}
                      </Text>
                    );
                  }


                  else if (cell.column.Header === "TRANSAXTION ID") {
                    data = (
                      <Text color={textColor} fontSize='sm' fontWeight='700'>
                        {cell.value}
                      </Text>
                    );
                  } else if (cell.column.Header === "GATEWAY") {
                    data = (
                      <Text color={textColor} fontSize='sm' fontWeight='700'>
                        {cell.value}
                      </Text>
                    );
                  }

                  else if (cell.column.Header === "STATUS") {
                    data = (
                      <Text color={textColor} fontSize='sm' fontWeight='700'>
                        {cell.value}
                      </Text>
                    )
                  }
                  

                  return (
                    <Td
                      {...cell.getCellProps()}
                      key={index}
                      fontSize={{ sm: "14px" }}
                      minW={{ sm: "150px", md: "200px", lg: "auto" }}
                      borderColor='transparent'>
                      {data}
                    </Td>
                  );
                })}
              </Tr>
            );
          })}
        </Tbody>
      </Table>

      <HStack width={'100%'}>
          <ChakraPagination/>
      </HStack>

    </Card>
  );
}
