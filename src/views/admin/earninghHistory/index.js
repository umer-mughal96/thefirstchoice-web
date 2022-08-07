import { Stack } from '@chakra-ui/react'
import React from 'react'
import ColumnsTable from '../dataTables/components/ColumnsTable'
import {
  columnsDataColumns
} from "../dataTables/variables/columnsData";
import tableDataColumns from "../dataTables/variables/tableDataColumns.json";

const EarningHistory = () => {
  return (
    
    <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
          <ColumnsTable
            columnsData={columnsDataColumns}
            tableData={tableDataColumns}
            earningHistory={true}
          />
        </Stack>
  )
}

export default EarningHistory