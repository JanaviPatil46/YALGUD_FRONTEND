import * as React from "react";

import { alpha } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import AppNavbar from "./components/AppNavbar";
import Header from "./components/Header";
import MainGrid from "./components/MainGrid";
import SideMenu from "./components/SideMenu";
import AppTheme from "./shared-theme/AppTheme";
import { Routes, Route ,Navigate} from "react-router-dom";

import NewOrders from "./pages/NewOrders";
import ApprovedOrders from "./pages/ApprovedOrders"
import DispatchOrders from "./pages/DispatchOrders"
import DeliveredOrders from "./pages/DeliveredOrders"
import UsersTable from "./pages/UsersTable"
import CustomerInfo from "./pages/CustomerInfo"
export default function Dashboard(props) {
  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <Box sx={{ display: "flex" }}>
        <SideMenu />
        <AppNavbar />
        {/* Main content */}
        <Box
          component="main"
          sx={(theme) => ({
            flexGrow: 1,
            backgroundColor: theme.vars
              ? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
              : alpha(theme.palette.background.default, 1),
            overflow: "auto",
          })}
        >
          <Stack
            spacing={2}
            sx={{
              alignItems: "center",
              mx: 3,
              pb: 5,
              mt: { xs: 8, md: 0 },
            }}
          >
            <Header />

            <Routes>
              {/* <Route path="/insights" element={<MainGrid />} /> */}
              <Route path="/" element={<Navigate to="/insights" replace />} />
              <Route path="/insights" element={<MainGrid />} />
              <Route path="/new" element={<NewOrders />} />
             <Route path="/approved" element={<ApprovedOrders/>}/>
             <Route path="/dispatch" element={<DispatchOrders/>}/>
             <Route path="/delivered" element={<DeliveredOrders/>}/>
             <Route path="/customers" element={<UsersTable/>}/>
             <Route path="/customer/:data" element={<CustomerInfo/>}/>
            </Routes>
          </Stack>
        </Box>
      </Box>
    </AppTheme>
  );
}
