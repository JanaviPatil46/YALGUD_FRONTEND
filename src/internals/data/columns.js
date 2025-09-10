// export const columns = [
//   { field: 'id', headerName: 'ID', width: 70 },
//   { field: 'orderNumber', headerName: 'Order No', width: 120 },
//   { field: 'customerName', headerName: 'Customer Name', width: 180 },
//   { field: 'product', headerName: 'Product', width: 150 },
//   { field: 'quantity', headerName: 'Quantity', width: 100, type: 'number' },
//   { field: 'total', headerName: 'Total', width: 120, type: 'number' },
//   { field: 'status', headerName: 'Status', width: 150 },
//   { field: 'orderDate', headerName: 'Order Date', width: 150 },
// ];


import { Link } from "react-router-dom";

export const columns = [
  {
    field: "orderNumber",
    headerName: "Order No",
    width: 120,
  },
    {
    field: "customerName",
    headerName: "Customer",
    width: 200,
    renderCell: (params) => {
      // params.row.orderId is the customer ID
      return (
        <Link
          to={`/customer/${params.row.customerId}`}
          style={{ textDecoration: "none", color: "#1976d2" }}
        >
          {params.value} {/* Already mapped to correct language in OrdersTablesByStatus */}
        </Link>
      );
    },
  },

  {
    field: "product",
    headerName: "Product",
    width: 150,
  },
  {
    field: "quantity",
    headerName: "Quantity",
    width: 100,
  },
  {
    field: "total",
    headerName: "Total",
    width: 120,
  },
  {
    field: "status",
    headerName: "Status",
    width: 120,
  },
  {
    field: "orderDate",
    headerName: "Order Date",
    width: 120,
  },
];
