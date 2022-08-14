import { Box, HStack } from '@chakra-ui/react'
import React from 'react'
import SupportBox from './components/SupportBox'
import ComplexTable from '../dataTables/components/ComplexTable'
import { columnsDataComplex } from '../dataTables/variables/columnsData'
import tableDataComplex from '../dataTables/variables/tableDataComplex.json'
import UserSupportTable from './components/table/UserSupportTable'


const UserSupport = () => {
  return (
    <Box pt={{ base: "180px", md: "80px", xl: "80px" }}>
      <HStack width={'100%'} spacing={4} alignItems={'flex-start'}>
        <SupportBox />
        <UserSupportTable columnsData={columnsDataComplex}
            tableData={tableDataComplex.userSupportList}/>
      </HStack>
    </Box>
  )
}

export default UserSupport