import React, { useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import { rows } from "../internals/data/rows"; // the rows you provided
import { useLanguage } from "../context/LanguageContext";
import { Link } from "react-router-dom";

// Define columns for UserTable
const userColumns = [
  {
    field: "customerId",
    headerName: "User ID",
    width: 100,
  },
  {
    field: "customerName",
    headerName: "User Name",
    width: 200,
    renderCell: (params) => (
      <Link
        to={`/customer/${params.row.customerId}`}
        style={{ textDecoration: "none", color: "#1976d2" }}
      >
        {params.value}
      </Link>
    ),
  },

];

export default function UserTable() {
  const { language } = useLanguage();
  const [lang, setLang] = useState("en");

  // Map rows to display names in selected language
  const displayedRows = rows.map((row) => ({
    ...row,
    customerName: row.customerName[language],
    // product: row.product[language],
    // status: row.status[language],
  }));

  return (
    <div style={{ height: 500, width: "100%" }}>
      <DataGrid
        rows={displayedRows}
        columns={userColumns}
        checkboxSelection
        initialState={{
          pagination: { paginationModel: { pageSize: 20 } },
        }}
        pageSizeOptions={[5, 10, 20, 40, 50]}
      />
    </div>
  );
}
