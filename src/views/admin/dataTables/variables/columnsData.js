export const columnsDataDevelopment = [
  {
    Header: "NAME",
    accessor: "name",
  },
  {
    Header: "TECH",
    accessor: "tech",
  },
  {
    Header: "DATE",
    accessor: "date",
  },
  {
    Header: "PROGRESS",
    accessor: "progress",
  },
];

export const columnsDataCheck = [
  {
    Header: "NAME",
    accessor: "name",
  },
  {
    Header: "PROGRESS",
    accessor: "progress",
  },
  {
    Header: "QUANTITY",
    accessor: "quantity",
  },
  {
    Header: "DATE",
    accessor: "date",
  },
];

export const columnsDataColumns = [
  {
    Header: "NAME",
    accessor: "name",
  },
  {
    Header: "PROGRESS",
    accessor: "progress",
  },
  {
    Header: "QUANTITY",
    accessor: "quantity",
  },
  {
    Header: "DATE",
    accessor: "date",
  },
];

export const columnsDataComplex = [
  {
    Header: "TICKET NO",
    accessor: "ticket",
  },
  {
    Header: "STATUS",
    accessor: "activated",
  },
  {
    Header: "DATE",
    accessor: "createdAt",
  },
  {
    Header: "ACTION",
    accessor: "action",
  },
];


export const supportTableData = [
  {
    Header: "TICKET NO",
    accessor: "ticketNumber",
  },
  {
    Header: "STATUS",
    accessor: "activated",
  },
  {
    Header: "DATE",
    accessor: "createdAt",
  },
  {
    Header: "ACTION",
    accessor: "action",
  },
];


export const fundTableData = [
  {
    Header: "SN",
    accessor: "serialNumber",
  },
  {
    Header: "STATUS",
    accessor: "status",
  },
  {
    Header: "DATE",
    accessor: "createdAt",
  },
  {
    Header: "AMOUNT",
    accessor: "amount",
  },
  {
    Header: "TRANSACTION ID",
    accessor: "transactionId",
  }
];

export const earningTableData = [
  {
    Header: "SN",
    accessor: "serialNumber",
  },{
    Header: 'USERNAME',
    accessor: 'from.username'
  },
  {
    Header: "DATE",
    accessor: "createdAt",
  },
  {
    Header: "AMOUNT",
    accessor: "amount",
  },
  {
    Header: "TYPE",
    accessor: "receiptType",
  },
  {
    Header: "LEVEL",
    accessor: "level",
  },
];

export const referalTableData = [
  {
    Header: "NAME",
    accessor: "fullName",
  },{
    Header: 'USERNAME',
    accessor: 'username'
  },
  {
    Header: "REGISTER DATE",
    accessor: "createdAt",
  },
  {
    Header: "PHONE",
    accessor: "phoneNumber",
  },
  {
    Header: "PLANS",
    accessor: "activeMembershipRef.membershipId",
  },
];

export const withdrawTableData = [
  {
    Header: "SN",
    accessor: "_id",
  },{
    Header: 'USERNAME',
    accessor: 'username'
  },
  {
    Header: "DATE",
    accessor: "createdAt",
  },
  {
    Header: "AMOUNT",
    accessor: "amount",
  },
  {
    Header: "WITHDRAWL FEE",
    accessor: "fee",
  },
  {
    Header: "TRX ID",
    accessor: "txId",
  },
  {
    Header: "REASON",
    accessor: "reason",
  },
  {
    Header: "STATUS",
    accessor: "status",
  },
];