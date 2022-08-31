import { Box, HStack, Text, Stack, useToast, CircularProgress } from "@chakra-ui/react";
import React, { useEffect, useState } from "react";
import SupportBox from "./components/SupportBox";
import ComplexTable from "../dataTables/components/ComplexTable";
import {
  columnsDataComplex,
  supportTableData,
} from "../dataTables/variables/columnsData";
import tableDataComplex from "../dataTables/variables/tableDataComplex.json";
import UserSupportTable from "./components/table/UserSupportTable";
import { useDispatch, useSelector } from "react-redux";
import { useHistory, useLocation } from "react-router-dom";
import { getAllSupportTickets } from "actions/user";
import PaginatedItems from "../../../components/pagination/index";
import NoTableHistory from "components/card/NoTableHistory";

const UserSupport = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const history = useHistory();
  const toast = useToast();
  const [limit, pageLimit] = useState(5);
  const [isLoading, setIsLoading] = useState(false)

  const { supportTickets } = useSelector((state) => state.User);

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

  useEffect(() => {
    setIsLoading(true)
    dispatch(
      getAllSupportTickets(
        location.search ? location.search : `?limit=${limit}&skip=0`
      )
    );
    setIsLoading(false)
  }, [location.search]);

  const handlePageClick = (offset, pageCount) => {
    addQuery("skip", offset);
  };

  return (
    <Box pt={{ base: "180px", md: "102px", xl: "80px" }}>
      <Stack
        direction={{ base: "column", lg: "row" }}
        width={"100%"}
        spacing={{ base: 8, lg: 4 }}
        alignItems={"flex-start"}
      >
        <SupportBox />

        {isLoading ?
        <CircularProgress isIndeterminate={true}/>
        :
        supportTickets?.tickets.length > 0 ? (
          <Stack width={"100%"}>
            <UserSupportTable
              columnsData={supportTableData}
              tableData={supportTickets.tickets}
              addQuery={addQuery}
              removeQuery={removeQuery}
            />
            <PaginatedItems
              itemsPerPage={limit}
              handlePageClickForApi={handlePageClick}
              itemsCount={supportTickets.pagination.total}
            />
          </Stack>
        ) : (
          <Stack width={"100%"} pt={{ base: "180px", md: "80px", xl: "80px" }}>
            <NoTableHistory name={"user tickets"} description={'tickets create'} />
          </Stack>
        )}
      </Stack>
    </Box>
  );
};

export default UserSupport;
