import { Stack } from '@chakra-ui/react'
import React from 'react'

import EarningHistoryTable from './components/table/EarningHistoryTable';
import { columnsDataComplex, earningTableData } from '../dataTables/variables/columnsData'
import tableDataComplex from '../dataTables/variables/tableDataComplex.json'

const EarningHistory = () => {
  return (
    
    <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
          <EarningHistoryTable columnsData={earningTableData}
            tableData={tableDataComplex.earningHistory}/>
        </Stack>
  )
}

export default EarningHistory