import React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { columns } from "../internals/data/columns";
import { rows } from "../internals/data/rows";
import { useLanguage } from "../context/LanguageContext";
import { Box, Typography } from "@mui/material";

export default function OrdersTablesByStatus() {
  const { language } = useLanguage();

  // Define statuses
  const statuses = [
    // { en: "Pending", mr: "प्रलंबित" },
    { en: "Ready to Dispatch", mr: "पाठविण्यास तयार" },
    // { en: "Delivered", mr: "वितरित" },
    // { en: "Approved", mr: "मंजूर" },
    // { en: "Cancelled", mr: "रद्द केले" },
  ];

  return (
  <Box
      sx={{
        width: "100%",
        maxWidth: { sm: "100%", md: "1700px" },
        flexGrow: 1,
      
       
      }}
    >
      {statuses.map(status => {
        const filteredRows = rows
          .filter(row => row.status[language] === status[language])
          .map(row => ({
            ...row,
            customerName: row.customerName[language],
            product: row.product[language],
            status: row.status[language],
          }));

        return (
          <Box key={status[language]} mt={2}>
            <Typography variant="h6" mb={1}>
              {status[language]} 
            </Typography>
            <div style={{ height: 400, width: "100%" }}>
              <DataGrid
                rows={filteredRows}
                columns={columns}
                checkboxSelection
                initialState={{
                  pagination: { paginationModel: { pageSize: 20 } },
                }}
                pageSizeOptions={[5, 10, 20, 40, 50]}
              />
            </div>
          </Box>
        );
      })}
    </Box>
  );
}
