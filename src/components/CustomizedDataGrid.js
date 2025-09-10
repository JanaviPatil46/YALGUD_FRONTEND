// import * as React from 'react';
// import { DataGrid } from '@mui/x-data-grid';
// import { columns, rows } from '../internals/data/gridData';

// export default function CustomizedDataGrid() {
//   return (
//     <DataGrid
//       checkboxSelection
//       rows={rows}
//       columns={columns}
//       getRowClassName={(params) =>
//         params.indexRelativeToCurrentPage % 2 === 0 ? 'even' : 'odd'
//       }
      // initialState={{
      //   pagination: { paginationModel: { pageSize: 20 } },
      // }}
//       pageSizeOptions={[10, 20, 50]}
//       disableColumnResize
//       density="compact"
//       slotProps={{
//         filterPanel: {
//           filterFormProps: {
//             logicOperatorInputProps: {
//               variant: 'outlined',
//               size: 'small',
//             },
//             columnInputProps: {
//               variant: 'outlined',
//               size: 'small',
//               sx: { mt: 'auto' },
//             },
//             operatorInputProps: {
//               variant: 'outlined',
//               size: 'small',
//               sx: { mt: 'auto' },
//             },
//             valueInputProps: {
//               InputComponentProps: {
//                 variant: 'outlined',
//                 size: 'small',
//               },
//             },
//           },
//         },
//       }}
//     />
//   );
// }


import React, { useState } from 'react';
import { DataGrid } from '@mui/x-data-grid';
import { columns } from '../internals/data/columns';
import { rows } from '../internals/data/rows';
import { useLanguage } from "../context/LanguageContext";
export default function OrdersTable() {
  const [lang, setLang] = useState('en');
  const { language } = useLanguage();
  // Map rows to display language
  const displayedRows = rows.map(row => ({
    ...row,
    customerName: row.customerName[language],
    product: row.product[language],
    status: row.status[language],
  }));

  return (
    <div style={{ height: 500, width: '100%' }}>
      <DataGrid
        rows={displayedRows}
        columns={columns}
        checkboxSelection
      
              initialState={{
        pagination: { paginationModel: { pageSize: 20 } },
      }}

        pageSizeOptions={[5, 10, 20,40,50]}
      />
    </div>
  );
}
