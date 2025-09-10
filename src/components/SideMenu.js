// import * as React from 'react';
// import { styled } from '@mui/material/styles';
// import Avatar from '@mui/material/Avatar';
// import MuiDrawer, { drawerClasses } from '@mui/material/Drawer';
// import Box from '@mui/material/Box';
// import Divider from '@mui/material/Divider';
// import Stack from '@mui/material/Stack';
// import Typography from '@mui/material/Typography';
// import SelectContent from './SelectContent';
// import MenuContent from './MenuContent';
// import CardAlert from './CardAlert';
// import OptionsMenu from './OptionsMenu';

// const drawerWidth = 240;

// const Drawer = styled(MuiDrawer)({
//   width: drawerWidth,
//   flexShrink: 0,
//   boxSizing: 'border-box',
//   mt: 10,
//   [`& .${drawerClasses.paper}`]: {
//     width: drawerWidth,
//     boxSizing: 'border-box',
//   },
// });

// export default function SideMenu() {
//   return (
//     <Drawer
//       variant="permanent"
//       sx={{
//         display: { xs: 'none', md: 'block' },
//         [`& .${drawerClasses.paper}`]: {
//           backgroundColor: 'background.paper',
//         },
//       }}
//     >
//       <Box
//         sx={{
//           display: 'flex',
//           mt: 'calc(var(--template-frame-height, 0px) + 4px)',
//           p: 1.5,
//         }}
//       >
//         <SelectContent />
//       </Box>
//       <Divider />
//       <Box
//         sx={{
//           overflow: 'auto',
//           height: '100%',
//           display: 'flex',
//           flexDirection: 'column',
//         }}
//       >
//         <MenuContent />
//         {/* <CardAlert /> */}
//       </Box>
      // <Stack
      //   direction="row"
      //   sx={{
      //     p: 2,
      //     gap: 1,
      //     alignItems: 'center',
      //     borderTop: '1px solid',
      //     borderColor: 'divider',
      //   }}
      // >
      //   <Avatar
      //     sizes="small"
      //     alt="Riley Carter"
      //     src="/static/images/avatar/7.jpg"
      //     sx={{ width: 36, height: 36 }}
      //   />
      //   <Box sx={{ mr: 'auto' }}>
      //     <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: '16px' }}>
      //       Riley Carter
      //     </Typography>
      //     <Typography variant="caption" sx={{ color: 'text.secondary' }}>
      //       riley@email.com
      //     </Typography>
      //   </Box>
      //   <OptionsMenu />
      // </Stack>
//     </Drawer>
//   );
// }


import * as React from "react";
import { useEffect, useContext, useState } from "react";
import { styled } from "@mui/material/styles";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import { Button, Paper } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import MuiDrawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Tooltip from "@mui/material/Tooltip";
import { drawerClasses } from "@mui/material/Drawer";
import SelectContent from "./SelectContent";
import MenuContent from "./MenuContent";
import OptionsMenu from "./OptionsMenu";

import { toast } from "material-react-toastify";
import MenuButton from "./MenuButton";
// import Logo from "../Images/snplogo.png";
// import Logo from "../Images/logo.png";
const drawerWidth = 240;
const collapsedWidth = 72;

const Drawer = styled(MuiDrawer, {
  shouldForwardProp: (prop) => prop !== "collapsed",
})(({ theme, collapsed }) => ({
  width: collapsed ? collapsedWidth : drawerWidth,
  flexShrink: 0,
  whiteSpace: "nowrap",
  boxSizing: "border-box",
  mt: 10,
  transition: theme.transitions.create("width", {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.enteringScreen,
  }),
  "& .MuiDrawer-paper": {
    width: collapsed ? collapsedWidth : drawerWidth,
    overflowX: "hidden",
    transition: theme.transitions.create("width", {
      easing: theme.transitions.easing.sharp,
      duration: theme.transitions.duration.enteringScreen,
    }),
    backgroundColor: theme.palette.background.paper,
  },
}));

export default function SideMenu() {

  const [collapsed, setCollapsed] = useState(false);


 

  const toggleCollapse = () => {
    setCollapsed(!collapsed);
  };

  return (
    <Drawer
      variant="permanent"
      collapsed={collapsed}
      sx={{
        display: { xs: "none", md: "block" },
        [`& .${drawerClasses.paper}`]: {
          backgroundColor: "background.paper",
        },
      }}
    >
   
      <Box
        sx={{
          display: "flex",
          justifyContent: collapsed ? "center" : "space-between",
          alignItems: "center",
          p: 1,
          mt: "calc(var(--template-frame-height, 0px) + 4px)",
        }}
      >
        {!collapsed && (
          <Box sx={{ display: "flex", alignItems: "center", ml: 1 }}>
            {/* <img
              src={Logo} // Replace with your logo path
              alt="Company Logo"
              style={{ height: 60 }} // Adjust height as needed
            /> */}
          </Box>
        )}
        {/* title={collapsed ? "Expand" : "Collapse"} */}
        <Tooltip placement="right">
          <Box
            onClick={toggleCollapse}
            sx={{
              cursor: "pointer",
              backgroundColor: "info.main",
              // padding: '2px',
              textAlign: "center",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {collapsed ? (
              <ChevronRightIcon sx={{ color: "white", fontSize: "1.8rem" }} />
            ) : (
              <ChevronLeftIcon sx={{ color: "white", fontSize: "1.8rem" }} />
            )}
          </Box>
        </Tooltip>
      </Box>
      <Divider />
      <Box
        sx={{
          overflow: "auto",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        <MenuContent collapsed={collapsed} />
      </Box>

      {collapsed && (
        <Stack sx={{ p: 2 }}>
          <MenuButton >
            <LogoutRoundedIcon />
          </MenuButton>
        </Stack>
      )}
      {!collapsed ? (
              <Stack
        direction="row"
        sx={{
          p: 2,
          gap: 1,
          alignItems: 'center',
          borderTop: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Avatar
          sizes="small"
          alt="Riley Carter"
          src="/static/images/avatar/7.jpg"
          sx={{ width: 36, height: 36 }}
        />
        <Box sx={{ mr: 'auto' }}>
          <Typography variant="body2" sx={{ fontWeight: 500, lineHeight: '16px' }}>
            Riley Carter
          </Typography>
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            riley@email.com
          </Typography>
        </Box>
        <OptionsMenu />
      </Stack>
      ) : (
        <Box sx={{ p: 1, borderTop: "1px solid", borderColor: "divider" }}>
          <Tooltip  placement="right">
          <Avatar
          sizes="small"
          alt="Riley Carter"
          src="/static/images/avatar/7.jpg"
          sx={{ width: 36, height: 36 }}
        />
          </Tooltip>
        </Box>
      )}

      
    </Drawer>
  );
}
