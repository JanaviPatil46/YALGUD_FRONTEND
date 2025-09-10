import React, { useState } from "react";
import {
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Collapse,
  Stack,  Tooltip,
} from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import * as Icons from "@mui/icons-material";
import AppTheme from "../shared-theme/AppTheme";
import { sidebarItems } from "../data/sidebarItems";
import { useLanguage } from "../context/LanguageContext"; // 🔥 use context

export default function MenuContent({ collapsed }) {
  const location = useLocation();
  const navigate = useNavigate();
  const [openSubmenus, setOpenSubmenus] = useState({});
  const { language } = useLanguage(); // 🔥 get selected language

  const toggleSubmenu = (label) => {
    setOpenSubmenus((prev) => ({
      ...prev,
      [label]: !prev[label],
    }));
  };

  const menuItems = sidebarItems[language] || sidebarItems.en; // ✅ choose lang

  // const renderMenuItem = (item) => {
  //   const Icon = Icons[item.icon] || Icons.HomeRounded;
  //   const isActive =
  //     location.pathname === item.path ||
  //     location.pathname.startsWith(item.path + "/");
   

  //   return (
     
  //       <Tooltip 
  //       title={collapsed ? item.label : ""} 
  //       placement="right"
  //       key={item._id}
  //     >
  //       <ListItem disablePadding sx={{ display: "block" }}>
  //         <ListItemButton
  //           selected={isActive}
  //           onClick={() => navigate(item.path)}
  //           sx={{ 
  //             borderRadius: 2,
  //             mb: 1.2,
  //             minHeight: 48,
  //             justifyContent: collapsed ? 'center' : 'initial',
  //             px: 2.5,
             
  //           }}
  //         >
  //           {Icon && (
  //             <ListItemIcon 
  //               sx={{ 
  //                 // color: "text.menu",
  //                 minWidth: 0,
  //                 mr: collapsed ? 'auto' : 3,
  //                 justifyContent: 'center',
  //               }}
  //             >
  //               <Icon />
  //             </ListItemIcon>
  //           )}
  //           {!collapsed && (
  //             <ListItemText 
  //               primary={item.label} 
  //               sx={{ 
  //                 // color: "text.menu",
  //                 opacity: collapsed ? 0 : 1,
  //                 transition: 'opacity 0.2s',
  //               }} 
  //             />
  //           )}
  //         </ListItemButton>
  //       </ListItem>
  //     </Tooltip>
  //   );
  // };
 const renderMenuItem = (item) => {
  const Icon = Icons[item.icon] || Icons.HomeRounded;
  const isActive =
    location.pathname === item.path ||
    location.pathname.startsWith(item.path + "/");

  const hasChildren = item.children && item.children.length > 0;
  const isOpen = openSubmenus[item.path] || false;

  return (
    <React.Fragment key={item.path}>
      <Tooltip title={collapsed ? item.label : ""} placement="right">
        <ListItem disablePadding sx={{ display: "block" }}>
          <ListItemButton
            selected={isActive}
            onClick={() => {
              if (hasChildren) {
                toggleSubmenu(item.path);
              } else {
                navigate(item.path);
              }
            }}
            sx={{
              borderRadius: 2,
              mb: 1.2,
              minHeight: 48,
              justifyContent: collapsed ? "center" : "initial",
              px: 2.5,
            }}
          >
            <ListItemIcon
              sx={{
                minWidth: 0,
                mr: collapsed ? "auto" : 3,
                justifyContent: "center",
              }}
            >
              <Icon />
            </ListItemIcon>

            {!collapsed && (
              <ListItemText
                primary={item.label}
                sx={{
                  opacity: collapsed ? 0 : 1,
                  transition: "opacity 0.2s",
                }}
              />
            )}

            {/* show expand icon if has children */}
            {!collapsed && hasChildren && (isOpen ? <ExpandLess /> : <ExpandMore />)}
          </ListItemButton>
        </ListItem>
      </Tooltip>

      {/* render children */}
      {hasChildren && (
        <Collapse in={isOpen} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            {item.children.map((child) => {
              const ChildIcon = Icons[child.icon] || Icons.Circle;
              const isChildActive = location.pathname === child.path;

              return (
                <ListItem
                  key={child.path}
                  disablePadding
                  sx={{ display: "block", pl: collapsed ? 0 : 4 }}
                >
                  <ListItemButton
                    selected={isChildActive}
                    onClick={() => navigate(child.path)}
                    sx={{
                      borderRadius: 2,
                      mb: 1,
                      minHeight: 40,
                      justifyContent: collapsed ? "center" : "initial",
                      px: 2.5,
                    }}
                  >
                    <ListItemIcon
                      sx={{
                        minWidth: 0,
                        mr: collapsed ? "auto" : 2,
                        justifyContent: "center",
                      }}
                    >
                      <ChildIcon fontSize="small" />
                    </ListItemIcon>

                    {!collapsed && (
                      <ListItemText primary={child.label} />
                    )}
                  </ListItemButton>
                </ListItem>
              );
            })}
          </List>
        </Collapse>
      )}
    </React.Fragment>
  );
};

  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
      <List dense>{menuItems.map(renderMenuItem)}</List>
    </Stack>
  );
}
