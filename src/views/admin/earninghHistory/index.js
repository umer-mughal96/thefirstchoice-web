import { CircularProgress, Stack,Text, useToast } from '@chakra-ui/react'
import React, { useEffect, useState } from 'react'

import EarningHistoryTable from './components/table/EarningHistoryTable';
import { columnsDataComplex, earningTableData } from '../dataTables/variables/columnsData'
import tableDataComplex from '../dataTables/variables/tableDataComplex.json'
import { useHistory, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { getUserEarningHistory } from 'actions/user';
import PaginatedItems from "../../../components/pagination/index";
import NoTableHistory from 'components/card/NoTableHistory';

const EarningHistory = () => {
  const location = useLocation();
  const dispatch = useDispatch()
  const history = useHistory()
  const toast = useToast();
  const [limit, pageLimit] = useState(5);

  const [isLoading, setIsLoading] = useState(false)
  const { earningHistory } = useSelector(state => state.User)

  const addQuery = (key, value) => {
    let pathname = location.pathname;
    let searchParams = new URLSearchParams(location.search);
    searchParams.set(key, value);
    history.push({
      pathname: pathname,
      search: searchParams.toString(),
    });
  };

  const removeQuery = (key) => {
    let pathname = location.pathname;
    let searchParams = new URLSearchParams(location.search);
    searchParams.delete(key);
    history.push({
      pathname: pathname,
      search: searchParams.toString(),
    });
  };


  useEffect(()=>{
    setIsLoading(true)
    dispatch(getUserEarningHistory(location.search ? location.search : `?&skip=0`, toast));
    setIsLoading(false)
  },[location.search])

  const handlePageClick = (offset, pageCount) => {
    addQuery("skip", offset);
  };
  return (
    <Stack pt={{ base: "180px", md: "80px", xl: "80px" }}>
    {isLoading ?
        <CircularProgress isIndeterminate={true}/>
        :
    earningHistory?.histories?.length > 0 ?
    <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
          <EarningHistoryTable columnsData={earningTableData}
            tableData={earningHistory.histories}
            addQuery={addQuery}
            removeQuery={removeQuery}/>
            <PaginatedItems itemsPerPage={limit}
            handlePageClickForApi={handlePageClick}
            itemsCount={earningHistory.pagination.total}
            />
        </Stack>
        :
        <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
          <NoTableHistory name={'earning history'} description={'earning history starts'}/>
        </Stack>
      }
</Stack>
  )
}

export default EarningHistory